import { google } from 'googleapis';

export default async function handler(req, res) {
  // Solo permitir POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const { fecha, hora, vehiculo, telefono, servicio } = req.body;

    // Validar datos
    if (!fecha || !hora || !vehiculo || !telefono) {
      return res.status(400).json({ error: 'Faltan datos requeridos' });
    }

    // Configurar Google Calendar API
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/calendar'],
    });

    const calendar = google.calendar({ version: 'v3', auth });

    // Crear fecha y hora del evento
    const [year, month, day] = fecha.split('-');
    const [hours, minutes] = hora.split(':');
    const startDateTime = new Date(year, month - 1, day, hours, minutes);
    const endDateTime = new Date(startDateTime.getTime() + 60 * 60 * 1000); // +1 hora

    // Crear evento en Google Calendar
    const event = {
      summary: `Cita: ${servicio || 'Servicio de Cerrajería/Reprogramación'}`,
      description: `
        Cliente: ${telefono}
        Vehículo: ${vehiculo}
        Servicio: ${servicio || 'No especificado'}
      `,
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: 'Europe/Madrid',
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: 'Europe/Madrid',
      },
      attendees: [],
      reminders: {
        useDefault: false,
        overrides: [
          { method: 'email', minutes: 24 * 60 },
          { method: 'popup', minutes: 60 },
        ],
      },
    };

    const response = await calendar.events.insert({
      calendarId: process.env.GOOGLE_CALENDAR_ID,
      resource: event,
    });

    // Enviar respuesta exitosa
    return res.status(200).json({
      success: true,
      message: 'Cita creada exitosamente',
      eventId: response.data.id,
      eventLink: response.data.htmlLink,
    });

  } catch (error) {
    console.error('Error al crear cita:', error);
    return res.status(500).json({
      error: 'Error al crear la cita',
      details: error.message,
    });
  }
}
