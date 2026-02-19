import { sendEmail } from './_utils/email.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const { to, nombre, fecha, hora, servicio, vehiculo } = req.body;

    if (!to || !fecha || !hora) {
      return res.status(400).json({ error: 'Faltan datos requeridos' });
    }

    const result = await sendEmail({ to, nombre, fecha, hora, servicio, vehiculo });

    return res.status(200).json({ success: true, messageId: result?.id });
  } catch (error) {
    console.error('Error al enviar email:', error);
    return res.status(500).json({ error: 'Error al enviar email', details: error.message });
  }
}

