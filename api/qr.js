import { kv } from '@vercel/kv';

export default async function handler(req, res) {
  const { id } = req.query;

  // Si no hay ID, a la home
  if (!id) return res.redirect(302, 'https://www.ecu-key.es');

  try {
    // Buscamos el valor de la clave en Redis. 
    // Si en la DB guardaste "tarjeta" como clave, 'url' será el link.
    const urlDestino = await kv.get(id);

    if (urlDestino) {
      // (Opcional) Incrementar contador de clics
      // Creamos una clave aparte para estadísticas, ej: "stats:tarjeta"
      await kv.incr(`stats:${id}`);
      
      return res.redirect(302, urlDestino);
    }

    // Si el ID no existe
    return res.redirect(302, 'https://www.ecu-key.es');
    
  } catch (error) {
    console.error('Error en Vercel KV:', error);
    return res.redirect(302, 'https://www.ecu-key.es');
  }
}
// En la pestaña Storage de Vercel, entra en tu base de datos KV y usa la consola (CLI) integrada para añadir tus links:
//Para crear/actualizar un link:
//SET perfil https://instagram.com/tu_usuario

//Para ver cuántos clics lleva:
//GET stats:perfil

//Para borrarlo:
//DEL perfil