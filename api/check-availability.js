import { google } from 'googleapis';

async function getCalendarClient() {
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
  throw new Error('No hay credenciales de Google configuradas.');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const { fecha, horarios } = req.body;

    if (!fecha || !horarios || !Array.isArray(horarios)) {
      return res.status(400).json({ error: 'Faltan datos requeridos: fecha, horarios (array)' });
    }

    const calendar = await getCalendarClient();
    
    // Construir timeMin y timeMax para el día completo
    const [year, month, day] = fecha.split('-').map(Number);
    const dayStart = new Date(year, month - 1, day, 0, 0, 0);
    const dayEnd = new Date(year, month - 1, day, 23, 59, 59);

    const fb = await calendar.freebusy.query({
      requestBody: {
        timeMin: dayStart.toISOString(),
        timeMax: dayEnd.toISOString(),
        items: [{ id: process.env.GOOGLE_CALENDAR_ID }]
      }
    });

    const busySlots = fb.data.calendars?.[process.env.GOOGLE_CALENDAR_ID]?.busy || [];

    // Fecha/hora actual y mínima (6 horas desde ahora)
    const now = new Date();
    const minimumDateTime = new Date(now.getTime() + 6 * 60 * 60 * 1000);

    // Comprobar cada horario propuesto
    const availability = horarios.map(hora => {
      const [hours, minutes] = hora.split(':').map(Number);
      const slotStart = new Date(year, month - 1, day, hours, minutes);
      const slotEnd = new Date(slotStart.getTime() + 60 * 60 * 1000); // +1 hora

      // Verificar si está en el pasado o muy pronto (menos de 6h)
      if (slotStart < minimumDateTime) {
        return {
          hora,
          available: false
        };
      }

      // Verificar si se solapa con alguna franja ocupada
      const isOccupied = busySlots.some(busy => {
        const busyStart = new Date(busy.start);
        const busyEnd = new Date(busy.end);
        // Hay solapamiento si el inicio del slot está antes del fin de busy Y el fin del slot está después del inicio de busy
        return slotStart < busyEnd && slotEnd > busyStart;
      });

      return {
        hora,
        available: !isOccupied
      };
    });

    return res.status(200).json({ availability });
  } catch (error) {
    console.error('Error al verificar disponibilidad:', error);
    return res.status(500).json({ error: 'Error al verificar disponibilidad', details: error.message });
  }
}
