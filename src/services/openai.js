'use strict';

const OpenAI = require('openai');

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const MODEL  = process.env.OPENAI_MODEL || 'gpt-4o-mini';

/**
 * Genera descripción profesional y copy de Instagram para una propiedad.
 * @param {Object} data  - Datos del formulario de propiedad
 * @returns {Promise<{descripcion: string, instagram: string, puntos_clave: string[]}>}
 */
async function generatePropertyContent(data) {
  const amenidadesStr = data.amenidades.length
    ? data.amenidades.join(', ')
    : 'Sin amenidades adicionales especificadas';

  const systemPrompt = `Eres un copywriter especialista en bienes raíces.
Tu trabajo es crear textos profesionales, atractivos y orientados a la venta para agencias inmobiliarias.
Sé conciso, persuasivo y destaca los beneficios.
Responde SIEMPRE en formato JSON válido con las claves: descripcion, instagram, puntos_clave.`;

  const userPrompt = `Genera el contenido de marketing para esta propiedad:

DATOS:
- Tipo: ${data.tipo_propiedad} en ${data.operacion}
- Ubicación: ${data.ubicacion}, ${data.ciudad_estado}
- Precio USD: $${data.precio_usd}
- Precio CRC: ₡${data.precio_crc || 'No especificado'}
- Recámaras: ${data.recamaras}
- Baños: ${data.banos}
- M² terreno: ${data.metros_terreno}
- M² construcción: ${data.metros_construccion}
- Estacionamientos: ${data.estacionamientos}
- Amenidades: ${amenidadesStr}
- Perfil del Agente: ${data.descripcion_extra}
- Nombre Agente: ${data.nombre_agente}

ENTREGA:
1. "descripcion": Descripción profesional (150-200 palabras) para portal inmobiliario. Destaca características únicas y finaliza nombrando al agente y su experiencia.
2. "instagram": Copy para post de Instagram (máx 150 palabras). Usa emojis, llamadas a la acción directas hacia el agente y hashtags relevantes de bienes raíces en México (#BienesRaices #Inmobiliaria #${data.ciudad_estado.split(',')[0].replace(/\s+/g, '')} #Mexico).
3. "puntos_clave": Array de 5 bullets relámpago (máx 8 palabras c/u) para un escaneo rápido del comprador.

Responde SOLO con el JSON, sin codificación markdown adicional.`;

  try {
    const response = await client.chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userPrompt },
      ],
      temperature: 0.75,
      max_tokens:  900,
      response_format: { type: 'json_object' },
    });

    const raw = response.choices[0].message.content;
    const parsed = JSON.parse(raw);

    return {
      descripcion:  parsed.descripcion  || 'Sin descripción generada.',
      instagram:    parsed.instagram    || 'Sin copy de Instagram generado.',
      puntos_clave: Array.isArray(parsed.puntos_clave) ? parsed.puntos_clave : [],
    };

  } catch (err) {
    console.error('[OPENAI ERROR]', err.message);
    // Fallback si falla la API
    return {
      descripcion:  `${data.tipo_propiedad} en ${data.operacion} ubicado en ${data.ubicacion}, ${data.ciudad_estado}. Precio: $${data.precio_usd} USD. ${data.recamaras} recámaras. Contacta a ${data.nombre_agente} para conocer tu próximo hogar.`,
      instagram:    `🏠 ${data.tipo_propiedad} en ${data.operacion}\n📍 ${data.ubicacion}\n💰 $${data.precio_usd} USD\n🛏 ${data.recamaras} rec. | 🚿 ${data.banos} baños\n📞 Contáctanos: ${data.telefono_agente}\n#BienesRaices #Inmobiliaria #Mexico`,
      puntos_clave: [
        `${data.recamaras} recámaras y ${data.banos} baños`,
        `${data.metros_terreno} m² de terreno`,
        `${data.estacionamientos} estacionamientos`,
        `Ubicado en ${data.ciudad_estado}`,
        `Precio: $${data.precio_usd} USD`,
      ],
    };
  }
}

module.exports = { generatePropertyContent };
