# Configuración Google Calendar para ecu-key

Este documento explica dos flujos para permitir que la API del backend (endpoint `api/create-appointment.js`) cree eventos en tu calendario de Google, y ofrece notas sobre cómo vincular esto con el Perfil de Empresa de Google (Bookings).

Resumen de opciones:
- Opción A (recomendada para servidores): Cuenta de servicio + compartir calendario.
- Opción B (cuando necesitas actuar en nombre de un usuario): OAuth2 + Refresh Token.

-------

## Requisitos previos
- Cuenta Google con el calendario que usarás (por ejemplo la cuenta del negocio o la cuenta utilizada por Google Business Profile).
- Acceso a Google Cloud Console para crear proyecto y credenciales.

-------

## Opción A — Cuenta de servicio (server-to-server)
Esta opción permite que tu backend cree eventos sin interacción manual posterior.

1) Crear proyecto en Google Cloud
- Entra a https://console.cloud.google.com
- Crea o selecciona un proyecto.
- Habilita la API de Google Calendar: "APIs & Services" → "Library" → buscar "Google Calendar API" → "Enable".

2) Crear una cuenta de servicio
- "IAM & Admin" → "Service accounts" → "Create Service Account".
- Dale un nombre (ej. "ecu-key-calendar-bot").
- Crear una clave JSON: en la cuenta de servicio creada, "Keys" → "Add Key" → "Create new key" → tipo JSON. Descarga el JSON.

3) Configurar variables de entorno en tu servidor
Extrae del JSON:
- `client_email` → valor para `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `private_key` → valor para `GOOGLE_PRIVATE_KEY` (asegúrate de mantener los \n literales, o introducir como se indica abajo)

En `.env.local` (no subir a git):

```env
GOOGLE_SERVICE_ACCOUNT_EMAIL=tu-service-account@proyecto.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nMIIC...\n-----END PRIVATE KEY-----\n"
GOOGLE_CALENDAR_ID=tu-email-o-id-de-calendario@group.calendar.google.com
GOOGLE_CALENDAR_TIMEZONE=Europe/Madrid
```

Nota: en el archivo `api/create-appointment.js` ya se reemplaza `\\n` por saltos de línea.

4) Compartir el calendario con la cuenta de servicio
- Abre Google Calendar con la cuenta que contiene el calendario que usarás.
- Configuración del calendario → "Compartir con personas específicas" → añade la `GOOGLE_SERVICE_ACCOUNT_EMAIL`.
- Dale permisos "Make changes to events" (o "Make changes and manage sharing" si lo deseas).

5) Probar
- Ejecuta tu servidor local con las variables cargadas y llama al endpoint POST `/api/create-appointment` con JSON.
- Si todo está bien, el evento aparecerá en el calendario compartido.

-------

## Opción B — OAuth2 (actuar en nombre de un usuario)
Útil si prefieres que el backend actúe como un usuario específico (ej. la cuenta del negocio).

1) En Google Cloud Console -> "APIs & Services" -> "Credentials" -> "Create Credentials" -> "OAuth client ID".
- Tipo: Web application o Desktop (si usarás OAuth playground para obtener refresh token).
- Añade el redirect URI apropiado si usas Web app.

2) Obtener Refresh Token (dos opciones)

A) OAuth 2.0 Playground (rápido):
- Ve a https://developers.google.com/oauthplayground
- En la rueda de configuración arriba a la derecha, marca "Use your own OAuth credentials" e introduce tu Client ID y Client Secret.
- En la lista de APIs, elige `https://www.googleapis.com/auth/calendar` y sigue los pasos para autorizar. Luego intercambia el código por tokens y copia el `refresh_token`.

B) Script Node (más control):
- Puedes usar un script que abra la URL de autorización y luego intercambie el código por tokens. Ejemplo mínimo (adaptar):

```js
// ejemplo-get-refresh-token.js
const { google } = require('googleapis');
const oauth2Client = new google.auth.OAuth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);
const scopes = ['https://www.googleapis.com/auth/calendar'];
const url = oauth2Client.generateAuthUrl({ access_type: 'offline', scope: scopes });
console.log('Visita esta URL y pega el código:', url);
// Luego intercambia el código por tokens con oauth2Client.getToken(code)
```

3) Variables de entorno

```env
GOOGLE_OAUTH_CLIENT_ID=tu-client-id.apps.googleusercontent.com
GOOGLE_OAUTH_CLIENT_SECRET=tu-client-secret
GOOGLE_OAUTH_REFRESH_TOKEN=1//0g...REFRESH_TOKEN...
GOOGLE_CALENDAR_ID=tu-email-o-id-de-calendario@group.calendar.google.com
GOOGLE_CALENDAR_TIMEZONE=Europe/Madrid
```

4) Probar
- Con estas variables en `.env.local` el endpoint `api/create-appointment` usará OAuth2 si detecta las variables.

-------

## Vinculación con Perfil de Empresa de Google (Google Business Profile / Bookings)

- Google ofrece un sistema de Reservas (Reserve with Google) que puede mostrar citas en tu Perfil de Empresa.
- Integrar directamente con el sistema de Bookings de Google puede requerir ser un proveedor autorizado o usar la API de Google Business Profile (que tiene límites y requisitos adicionales).

Opciones prácticas:
1) Calendario compartido (más sencillo):
	- Asegúrate de que el Perfil de Empresa está configurado para usar el mismo correo/calendario con el que creas eventos. Si las citas del Perfil de Empresa registran eventos en ese calendario, entonces crear eventos en ese mismo calendario hará que tanto el calendario como la cuenta del perfil vean las citas.
	- Por tanto: usar `GOOGLE_CALENDAR_ID` del calendario que está vinculado al Perfil de Empresa.

2) Integración avanzada (Bookings API / Business Profile API):
	- Revisar la documentación de Google Business Profile API y Reserve with Google. En muchos casos necesitas registrarte como proveedor o usar un partner.
	- Si necesitas que las reservas hechas en tu web aparezcan como "Bookings" directamente en el perfil, probablemente debas usar la integración oficial y cumplir requisitos (ver docs oficiales).

Nota: La solución más rápida y fiable suele ser usar la misma cuenta/calendario que el Perfil de Empresa y crear eventos ahí.

-------

## Ejemplo de prueba (PowerShell)

Suponiendo que tu servidor corre en http://localhost:5173 o similar y que `.env.local` está configurado:

```powershell
# Enviar petición de prueba
$body = @{
  fecha = '2026-02-10'
  hora = '10:00'
  vehiculo = 'Toyota Corolla 2018'
  telefono = '+34123456789'
  servicio = 'Cambio de llaves'
  duracion = '60'
} | ConvertTo-Json

Invoke-RestMethod -Uri 'http://localhost:5173/api/create-appointment' -Method Post -Body $body -ContentType 'application/json'
```

Respuesta esperada: JSON con `success: true` y `eventLink`.

-------

## Buenas prácticas
- No subas claves privadas ni `refresh_token` a repositorios públicos.
- Usa un proyecto de Google Cloud separado por ambiente (dev/staging/prod) si es posible.
- Para producción, protege el endpoint con autenticación (recaptcha, secret, rate limit) para evitar spam.

-------

## Siguientes pasos que puedo hacer por ti
- Puedo crear `.env.local` de ejemplo (local) con placeholders si quieres.
- Puedo ayudarte a generar un `refresh_token` paso a paso desde tu máquina.
- Puedo añadir pruebas automáticas básicas para el endpoint.

Dime cuál flujo prefieres (Cuenta de servicio o OAuth2) y continúo con los pasos siguientes (por ejemplo te ayudo a crear las credenciales y probar aquí mismo).
