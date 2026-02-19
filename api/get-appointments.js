import { kv } from '@vercel/kv';

export default async function handler(req, res) {
    if (req.method !== 'GET') {
        return res.status(405).json({ error: 'Método no permitido' });
    }

    try {
        const { email } = req.query;

        if (!email) {
            return res.status(400).json({ error: 'Email requerido' });
        }

        // Obtener citas del usuario desde Vercel KV
        const appointments = await kv.get(`appointments:${email}`) || [];

        // Ordenar por fecha (más recientes primero)
        const sortedAppointments = appointments.sort((a, b) => {
            const dateA = new Date(`${a.fecha}T${a.hora}`);
            const dateB = new Date(`${b.fecha}T${b.hora}`);
            return dateB - dateA;
        });

        return res.status(200).json({ appointments: sortedAppointments });
    } catch (error) {
        console.error('Error al obtener citas:', error);
        return res.status(500).json({ error: 'Error al obtener las citas', details: error.message });
    }
}
