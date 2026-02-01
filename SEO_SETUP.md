# Performance y SEO - Mejoras Implementadas

## Meta Tags Implementados

### Meta Tags Básicos
- ✅ Title optimizado con palabras clave
- ✅ Description (máx 160 caracteres)
- ✅ Keywords relevantes
- ✅ Autor y lenguaje
- ✅ Robots (index, follow)

### Open Graph (Facebook)
- ✅ og:type, og:url, og:title
- ✅ og:description, og:image
- ✅ og:locale, og:site_name

### Twitter Cards
- ✅ twitter:card, twitter:title
- ✅ twitter:description, twitter:image

### Geo Tags
- ✅ Ubicación de Murcia
- ✅ Coordenadas GPS

### Schema.org
- ✅ LocalBusiness structured data
- ✅ Información de contacto
- ✅ Horarios de apertura
- ✅ Servicios ofrecidos

## Archivos SEO Creados

1. **robots.txt** - Control de rastreo de bots
2. **sitemap.xml** - Mapa del sitio para motores de búsqueda
3. **.htaccess** - Optimizaciones de servidor (para Apache)
4. **SEO.jsx** - Componente React para meta tags dinámicos

## Optimizaciones de Rendimiento

### Vite Configuration
- Code splitting (vendor chunks)
- Minificación con Terser
- Eliminación de console.log en producción

### Vercel Configuration
- Headers de seguridad
- Cache para assets estáticos
- Rewrites para SPA

## Configuración por Página

### Home (/)
- Keywords: cerrajería automotriz, reprogramación llaves, ECU
- Prioridad sitemap: 1.0

### Servicios (/servicios)
- Keywords: duplicado llaves, chip tuning, remapeo ECU
- Prioridad sitemap: 0.9

### Reprogramación de Llaves (/servicios/reprogramacion-llaves)
- Keywords: reprogramación llaves coche, programación mandos, transponder
- Prioridad sitemap: 0.9
- Contenido: Servicios específicos de programación y duplicado

### Aumento de Potencia (/servicios/aumento-potencia)
- Keywords: chip tuning, aumento potencia, stage 1 stage 2, remapeo ECU
- Prioridad sitemap: 0.9
- Contenido: Optimización ECU, mejoras de rendimiento

### Sistemas Anti-Contaminación (/servicios/sistemas-contaminacion)
- Keywords: anulación DPF, EGR off, AdBlue, catalizador
- Prioridad sitemap: 0.9
- Contenido: Soluciones DPF/FAP, EGR, AdBlue, catalizador

### Citas (/citas)
- Keywords: reserva online, cita cerrajero
- Prioridad sitemap: 0.8

### Contacto (/contacto)
- Keywords: atención 24/7, contacto cerrajero
- Prioridad sitemap: 0.8

## Pasos Siguientes (Manual)

### 1. Imagen Open Graph
Crea una imagen optimizada (1200x630px) y súbela como:
- `/public/og-image.jpg`
- `/public/logo.jpg`

### 2. Actualizar Datos de Contacto
En [index.html](index.html), actualiza:
- Teléfono: Línea 62 (`telephone`)
- Dirección: Líneas 63-68 (`address`)

### 3. Google Search Console
1. Verifica la propiedad en https://search.google.com/search-console
2. Envía el sitemap: `https://ecu-key.es/sitemap.xml`

### 4. Google My Business
1. Crea/reclama tu perfil de negocio
2. Añade fotos, horarios, servicios

### 5. Analytics
Considera añadir:
- Google Analytics 4
- Google Tag Manager

### 6. Rendimiento
Después del deploy, verifica en:
- PageSpeed Insights
- GTmetrix
- WebPageTest

## Verificación

Para verificar que el SEO funciona correctamente:

```bash
# Ver el sitemap
curl https://ecu-key.es/sitemap.xml

# Ver robots.txt
curl https://ecu-key.es/robots.txt

# Verificar meta tags
# Abre el inspector del navegador > Elements > <head>
```

## Score Esperado

Con estas optimizaciones deberías obtener:
- ✅ Google PageSpeed: 90+ (móvil y escritorio)
- ✅ SEO Score: 95+
- ✅ Accesibilidad: 90+
- ✅ Mejores prácticas: 95+
