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

  const systemPrompt = `Eres un copywriter especialista en bienes raíces mexicano.
Tu trabajo es crear textos profesionales, atractivos y orientados a la venta para agencias inmobiliarias.
Usa terminología del mercado mexicano (MXN, colonias, fraccionamientos).
Sé conciso, persuasivo y destaca los beneficios más relevantes.
Responde SIEMPRE en formato JSON válido con las claves: descripcion, instagram, puntos_clave.`;

  const userPrompt = `Genera el contenido de marketing para esta propiedad:

DATOS:
- Tipo: ${data.tipo_propiedad} en ${data.operacion}
- Ubicación: ${data.ubicacion}
- Precio: $${data.precio} MXN
- Recámaras: ${data.recamaras}
- Baños: ${data.banos}
- M² terreno: ${data.metros_terreno}
- M² construcción: ${data.metros_construccion}
- Estacionamientos: ${data.estacionamientos}
- Amenidades: ${amenidadesStr}
- Notas adicionales: ${data.descripcion_extra}
- Agente: ${data.nombre_agente}

ENTREGA:
1. "descripcion": Descripción profesional (150-200 palabras) para portal inmobiliario. Destaca características únicas.
2. "instagram": Copy para post de Instagram (máx 200 palabras). Usa emojis, hashtags relevantes de México (#BienesRaices #Inmobiliaria #${data.ubicacion.split(',')[0].replace(/\s+/g, '')}) y un CTA claro.
3. "puntos_clave": Array de 5 bullets cortos (máx 8 palabras c/u) para una ficha rápida.

Responde SOLO con el JSON, sin markdown, sin explicaciones.`;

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
      descripcion:  `${data.tipo_propiedad} en ${data.operacion} ubicado en ${data.ubicacion}. Precio: $${data.precio} MXN. ${data.recamaras} recámaras, ${data.banos} baños. Contacta al agente para más información.`,
      instagram:    `🏠 ${data.tipo_propiedad} en ${data.operacion}\n📍 ${data.ubicacion}\n💰 $${data.precio} MXN\n🛏 ${data.recamaras} rec. | 🚿 ${data.banos} baños\n📞 Contáctanos: ${data.telefono_agente}\n#BienesRaices #Inmobiliaria #Mexico`,
      puntos_clave: [
        `${data.recamaras} recámaras y ${data.banos} baños`,
        `${data.metros_construccion} m² de construcción`,
        `${data.estacionamientos} lugar(es) de estacionamiento`,
        `Ubicado en ${data.ubicacion}`,
        `Precio: $${data.precio} MXN`,
      ],
    };
  }
}

module.exports = { generatePropertyContent };
