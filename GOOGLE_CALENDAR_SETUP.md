# 📅 Configuración de Google Calendar API para el Sistema de Citas

## Paso 1: Crear Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Nombra tu proyecto (ej: "ECU Key Murcia Citas")

## Paso 2: Habilitar Google Calendar API

1. En el menú lateral, ve a **APIs & Services** > **Library**
2. Busca "Google Calendar API"
3. Haz clic en **Enable** (Habilitar)

## Paso 3: Crear Service Account

1. Ve a **APIs & Services** > **Credentials**
2. Haz clic en **Create Credentials** > **Service Account**
3. Nombre: "calendario-citas-service"
4. Haz clic en **Create and Continue**
5. Rol: **Editor** (o Calendar > Calendar Admin)
6. Haz clic en **Done**

## Paso 4: Crear Clave (Key) para Service Account

1. En **Credentials**, busca tu Service Account creado
2. Haz clic en el email del Service Account
3. Ve a la pestaña **Keys**
4. Haz clic en **Add Key** > **Create New Key**
5. Selecciona formato **JSON**
6. Descarga el archivo JSON

## Paso 5: Compartir tu Google Calendar

1. Abre [Google Calendar](https://calendar.google.com)
2. Ve a **Configuración** (⚙️) > **Configuración**
3. En el menú lateral, selecciona tu calendario (normalmente es tu email)
4. Baja hasta **Compartir con personas específicas**
5. Haz clic en **Añadir personas**
6. Pega el email del Service Account (está en el JSON descargado como \`client_email\`)
7. Permisos: **Hacer cambios en los eventos**
8. Haz clic en **Enviar**

## Paso 6: Configurar Variables de Entorno en Vercel

### Opción A: Desde Vercel Dashboard (Recomendado)

1. Ve a tu proyecto en [Vercel Dashboard](https://vercel.com/dashboard)
2. Ve a **Settings** > **Environment Variables**
3. Añade estas 3 variables:

**GOOGLE_SERVICE_ACCOUNT_EMAIL**
- Valor: Copia el valor de \`client_email\` del JSON descargado
- Ejemplo: \`mi-service-account@proyecto-123456.iam.gserviceaccount.com\`

**GOOGLE_PRIVATE_KEY**
- Valor: Copia el valor completo de \`private_key\` del JSON (incluyendo las líneas -----BEGIN PRIVATE KEY----- y -----END PRIVATE KEY-----)
- ⚠️ **IMPORTANTE**: Déjalo tal cual, con los \\n (saltos de línea)

**GOOGLE_CALENDAR_ID**
- Valor: Tu email de Google Calendar (normalmente tu email de Gmail)
- Ejemplo: \`tu-email@gmail.com\`

### Opción B: Desde archivo .env.local (Para desarrollo local)

1. Copia el archivo \`.env.local.example\` a \`.env.local\`
2. Edita \`.env.local\` con tus valores del JSON descargado:

\`\`\`bash
GOOGLE_SERVICE_ACCOUNT_EMAIL=tu-service-account@proyecto.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\\nTU_CLAVE_AQUI\\n-----END PRIVATE KEY-----\\n"
GOOGLE_CALENDAR_ID=tu-email@gmail.com
\`\`\`

## Paso 7: Deploy en Vercel

1. Asegúrate de que las variables de entorno estén configuradas en Vercel
2. Haz push de tu código:

\`\`\`bash
git add .
git commit -m "Sistema de citas con Google Calendar"
git push
\`\`\`

3. Vercel desplegará automáticamente
4. ¡Listo! Tu sistema de citas está funcionando

## Paso 8: Probar el Sistema

1. Ve a tu sitio web
2. Navega a la página de Citas
3. Completa el formulario y haz clic en "CONFIRMAR CITA"
4. Revisa tu Google Calendar - deberías ver el evento creado

## 🔧 Solución de Problemas

### Error: "Calendar API has not been used..."
- Asegúrate de haber habilitado Google Calendar API en el paso 2

### Error: "Insufficient Permission"
- Verifica que compartiste el calendario con el Service Account (Paso 5)
- Asegura que el rol del Service Account es "Editor" o "Calendar Admin"

### Error: "Invalid credentials"
- Verifica que copiaste correctamente las variables de entorno
- Asegúrate de que GOOGLE_PRIVATE_KEY incluye todo, incluyendo BEGIN y END

### Los eventos no aparecen en el calendario
- Verifica que GOOGLE_CALENDAR_ID es tu email correcto
- Asegúrate de haber compartido el calendario con el Service Account

## 📱 Notificaciones Adicionales

Si quieres recibir notificaciones por WhatsApp o Email cuando alguien reserva:

1. **WhatsApp**: Usa servicios como Twilio WhatsApp API
2. **Email**: Usa servicios como SendGrid, Resend o Nodemailer
3. Agrega el código en el archivo \`api/create-appointment.js\`

## 🎉 ¡Listo!

Ahora tienes un sistema completo de citas que:
- ✅ Se integra con tu Google Calendar
- ✅ Mantiene tu diseño actual
- ✅ Es gratis (hasta límites generosos de Google)
- ✅ Funciona en Vercel sin servidor
- ✅ Envía notificaciones automáticas

¿Necesitas ayuda? Revisa la [documentación de Google Calendar API](https://developers.google.com/calendar/api/guides/overview)
