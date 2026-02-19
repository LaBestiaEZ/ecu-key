
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({ to, nombre, fecha, hora, servicio, vehiculo }) {
    if (!process.env.RESEND_API_KEY) {
        console.error('RESEND_API_KEY no definida');
        throw new Error('Configuración de email incompleta');
    }

    const recipients = Array.isArray(to) ? to : [to];

    const fechaFormateada = new Date(fecha + 'T00:00:00').toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const textVersion = `
¡Cita Confirmada!
Hola ${nombre || 'cliente'}, tu cita ha sido reservada con éxito.

Detalles:
- Servicio: ${servicio || 'Servicio'}
- Fecha: ${fechaFormateada}
- Hora: ${hora}
- Vehiculo: ${vehiculo || 'No especificado'}

Ubicación: Te contactaremos para confirmar los detalles.
Ver mis citas: https://ecu-key.es/mi-panel
    `.trim();

    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin: 0; padding: 0; background-color: #0a0a0a; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #0a0a0a; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="100%" max-width="600" cellpadding="0" cellspacing="0" style="max-width: 600px; background-color: #141414; border-radius: 16px; border: 1px solid #262626; overflow: hidden;">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #dc2626 0%, #991b1b 100%); padding: 32px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 24px; font-weight: 900; text-transform: uppercase; letter-spacing: -0.5px;">
                ECU Key <span style="font-weight: 400;">Murcia</span>
              </h1>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px 32px;">
              <div style="text-align: center; margin-bottom: 32px;">
                <div style="display: inline-block; background-color: #22c55e20; border-radius: 50%; padding: 16px; margin-bottom: 16px;">
                  <span style="font-size: 40px;">✓</span>
                </div>
                <h2 style="color: white; margin: 0 0 8px 0; font-size: 28px; font-weight: 900;">
                  ¡Cita Confirmada!
                </h2>
                <p style="color: #a1a1aa; margin: 0; font-size: 16px;">
                  Hola ${nombre || 'cliente'}, tu cita ha sido reservada con éxito
                </p>
              </div>
              
              <!-- Details Box -->
              <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #1a1a1a; border-radius: 12px; border: 1px solid #262626; margin-bottom: 24px;">
                <tr>
                  <td style="padding: 24px;">
                    <table width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #262626;">
                          <span style="color: #a1a1aa; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Servicio</span>
                          <p style="color: white; margin: 4px 0 0 0; font-size: 16px; font-weight: 600;">${servicio || 'Servicio'}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #262626;">
                          <span style="color: #a1a1aa; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Fecha</span>
                          <p style="color: white; margin: 4px 0 0 0; font-size: 16px; font-weight: 600; text-transform: capitalize;">${fechaFormateada}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 12px 0; border-bottom: 1px solid #262626;">
                          <span style="color: #a1a1aa; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Hora</span>
                          <p style="color: white; margin: 4px 0 0 0; font-size: 16px; font-weight: 600;">${hora}</p>
                        </td>
                      </tr>
                      <tr>
                        <td style="padding: 12px 0;">
                          <span style="color: #a1a1aa; font-size: 12px; text-transform: uppercase; letter-spacing: 1px;">Vehículo</span>
                          <p style="color: white; margin: 4px 0 0 0; font-size: 16px; font-weight: 600;">${vehiculo || 'No especificado'}</p>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
              
              <!-- Info Notice -->
              <div style="background-color: #dc262610; border: 1px solid #dc262640; border-radius: 8px; padding: 16px; margin-bottom: 24px;">
                <p style="color: #fca5a5; margin: 0; font-size: 14px; line-height: 1.5;">
                  <strong>📍 Ubicación:</strong> Te contactaremos para confirmar los detalles de la dirección.
                </p>
              </div>
              
              <!-- CTA Button -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td align="center">
                    <a href="https://ecu-key.es/mi-panel" style="display: inline-block; background-color: #dc2626; color: white; text-decoration: none; padding: 14px 32px; border-radius: 12px; font-weight: 700; font-size: 14px;">
                      Ver Mis Citas
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          
          <!-- Footer -->
          <tr>
            <td style="background-color: #0a0a0a; padding: 24px 32px; text-align: center; border-top: 1px solid #262626;">
              <p style="color: #71717a; margin: 0 0 8px 0; font-size: 12px;">
                © ${new Date().getFullYear()} ECU Key Murcia. Todos los derechos reservados.
              </p>
              <p style="color: #52525b; margin: 0; font-size: 11px;">
                Este correo fue enviado automáticamente tras tu reserva.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    const from = process.env.EMAIL_FROM || 'ECU Key Murcia <citas@ecu-key.es>';

    try {
        const { data, error } = await resend.emails.send({
            from,
            to: recipients,
            subject: `✓ Cita Confirmada - ${servicio} | ECU Key Murcia`,
            html: emailHtml,
            text: textVersion, // Versión en texto plano para evitar Spam
        });

        if (error) {
            console.error('Error Resend:', error);
            throw new Error(error.message);
        }

        return data;
    } catch (err) {
        console.error('Error enviando email:', err);
        throw err;
    }
}
