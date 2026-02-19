import { google } from 'googleapis';
import { kv } from '@vercel/kv';
import { sendEmail } from './_utils/email.js';

// Soporta dos modos de autenticación:
// 1) Cuenta de servicio: establecer GOOGLE_SERVICE_ACCOUNT_EMAIL, GOOGLE_PRIVATE_KEY y compartir el calendario con la cuenta de servicio.
// 2) OAuth2 (usuario): establecer GOOGLE_OAUTH_CLIENT_ID, GOOGLE_OAUTH_CLIENT_SECRET, GOOGLE_OAUTH_REFRESH_TOKEN.

function parseDateTime(fecha, hora, durationMinutes = 60) {
  const [year, month, day] = fecha.split('-').map(Number);
  const [hours, minutes] = hora.split(':').map(Number);
  const start = new Date(year, month - 1, day, hours, minutes);
  const end = new Date(start.getTime() + durationMinutes * 60 * 1000);
  return { start, end };
}

async function getCalendarClient() {
  // Preferir OAuth2 si están disponibles
  if (process.env.GOOGLE_OAUTH_CLIENT_ID && process.env.GOOGLE_OAUTH_CLIENT_SECRET && process.env.GOOGLE_OAUTH_REFRESH_TOKEN) {
    const oAuth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_OAUTH_CLIENT_ID,
      process.env.GOOGLE_OAUTH_CLIENT_SECRET
    );
    oAuth2Client.setCredentials({ refresh_token: process.env.GOOGLE_OAUTH_REFRESH_TOKEN });
    // El cliente de google apis acepta el auth client directamente
    return google.calendar({ version: 'v3', auth: oAuth2Client });
  }

  // Fallback a cuenta de servicio
  if (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY) {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });
    return google.calendar({ version: 'v3', auth });
  }

  throw new Error('No hay credenciales de Google configuradas. Configure GOOGLE_OAUTH_* o GOOGLE_SERVICE_ACCOUNT_* en las variables de entorno.');
}

async function saveAppointment(email, appointmentData) {
  if (!email) return; // Si no hay email, no guardamos

  try {
    const key = `appointments:${email}`;
    const existing = await kv.get(key) || [];
    existing.push(appointmentData);
    await kv.set(key, existing);
  } catch (error) {
    console.error('Error guardando cita en KV:', error);
    // No bloqueamos la creación de la cita si falla KV
  }
}

async function sendConfirmationEmail(appointmentData) {
  const { email } = appointmentData;

  if (!email) return;

  try {
    await sendEmail({ ...appointmentData, to: email });
    console.log(`Email de confirmación enviado a ${email}`);
  } catch (error) {
    console.error('Error enviando email:', error);
    // No bloqueamos la creación de la cita si falla el email
  }
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const { fecha, hora, vehiculo, telefono, nombre, email, servicio, duracion } = req.body;

    if (!fecha || !hora || !vehiculo || !telefono) {
      return res.status(400).json({ error: 'Faltan datos requeridos: fecha, hora, vehiculo, telefono' });
    }

    const durationMinutes = parseInt(duracion, 10) || 60;
    const { start, end } = parseDateTime(fecha, hora, durationMinutes);

    // Validar que la cita no sea en el pasado
    const now = new Date();
    if (start < now) {
      return res.status(400).json({ error: 'No se pueden reservar citas en fechas pasadas' });
    }

    // Validar que la cita tenga al menos 6 horas de antelación
    const sixHoursFromNow = new Date(now.getTime() + 6 * 60 * 60 * 1000);
    if (start < sixHoursFromNow) {
      return res.status(400).json({ error: 'Las citas deben reservarse con al menos 6 horas de antelación' });
    }

    const calendar = await getCalendarClient();

    const event = {
      summary: `Cita: ${servicio || 'Servicio'}`,
      description: `Cliente: ${nombre || telefono}\nTeléfono: ${telefono}\nVehículo: ${vehiculo}\nServicio: ${servicio || 'No especificado'}${email ? `\nEmail: ${email}` : ''}`,
      start: { dateTime: start.toISOString(), timeZone: process.env.GOOGLE_CALENDAR_TIMEZONE || 'Europe/Madrid' },
      end: { dateTime: end.toISOString(), timeZone: process.env.GOOGLE_CALENDAR_TIMEZONE || 'Europe/Madrid' },
      attendees: [],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 },
          { method: 'popup', minutes: 60 },
        ],
      },
    };

    // Comprobar disponibilidad con FreeBusy para evitar dobles reservas
    try {
      const fb = await calendar.freebusy.query({
        requestBody: {
          timeMin: start.toISOString(),
          timeMax: end.toISOString(),
          items: [{ id: process.env.GOOGLE_CALENDAR_ID }]
        }
      });

      const busy = fb.data.calendars?.[process.env.GOOGLE_CALENDAR_ID]?.busy;
      if (busy && busy.length > 0) {
        return res.status(409).json({ error: 'La franja seleccionada ya está ocupada. Por favor elige otro horario.' });
      }
    } catch (fbErr) {
      console.error('Error comprobando FreeBusy:', fbErr);
      // Si falla la comprobación de FreeBusy, continuamos intentando crear el evento
    }

    const response = await calendar.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      resource: event,
    });

    // Guardar cita en Vercel KV para el panel del usuario
    const appointmentData = {
      id: response.data.id,
      fecha,
      hora,
      vehiculo,
      telefono,
      nombre,
      email,
      servicio: servicio || 'Servicio',
      eventLink: response.data.htmlLink,
      createdAt: new Date().toISOString(),
    };

    await saveAppointment(email, appointmentData);

    // Enviar email de confirmación (awaiteamos para asegurar que se envíe en Serverless)
    await sendConfirmationEmail(appointmentData);

    return res.status(200).json({
      success: true,
      eventId: response.data.id,
      eventLink: response.data.htmlLink
    });
  } catch (error) {
    console.error('Error al crear cita:', error);
    return res.status(500).json({ error: 'Error al crear la cita', details: error.message });
  }
}

