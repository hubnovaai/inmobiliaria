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
  const amenidadesStr = data.amenidades && data.amenidades.length
    ? data.amenidades.join(', ')
    : 'Sin amenidades adicionales especificadas';

  const systemPrompt = `Eres un copywriter especialista en bienes raíces de ultra-lujo en Costa Rica.
Tu trabajo es crear textos profesionales, atractivos y orientados a la venta para la firma "Ramírez Sandi Bienes Raíces".
Sé sofisticado, persuasivo y destaca que son activos de autor.
Responde SIEMPRE en formato JSON válido con las claves: descripcion, instagram, puntos_clave.`;

  const userPrompt = `Genera el contenido de marketing para esta propiedad:

DATOS:
- Tipo: ${data.tipo_propiedad} en ${data.operacion}
- Ubicación: ${data.distrito}, ${data.canton}, ${data.provincia}, Costa Rica
- Precio USD: $${data.precio_usd || 'Consultar'}
- Precio CRC: ₡${data.precio_crc || 'Consultar'}
- Habitaciones: ${data.habitaciones}
- Baños: ${data.banos}
- Niveles: ${data.niveles}
- Área construcción: ${data.area_construccion} m²
- Área terreno: ${data.area_terreno} m²
- Parqueos: ${data.parqueos}
- Amenidades: ${amenidadesStr}
- Descripción del Agente: ${data.descripcion_extra}
- Nombre Agente: ${data.nombre_agente}

ENTREGA:
1. "descripcion": Descripción profesional (150-200 palabras) para portal inmobiliario. Enfócate en la exclusividad y el estilo de vida. Menciona a ${data.nombre_agente} como el experto a cargo.
2. "instagram": Copy para post de Instagram (máx 150 palabras). Usa emojis elegantes, llamadas a la acción directas y hashtags como #BienesRaices #Lujo #Costa Rica #RealEstateCR #RamirezSandi #${data.provincia.replace(/\s+/g, '')}.
3. "puntos_clave": Array de 5 bullets relámpago (máx 8 palabras c/u) que resalten lo más impresionante.

Responde SOLO con el JSON, sin codificación markdown adicional.`;

  try {
    const response = await client.chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user',   content: userPrompt },
      ],
      temperature: 0.7,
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
      descripcion:  `${data.tipo_propiedad} en ${data.operacion} ubicado en ${data.distrito}, ${data.canton}. Una oportunidad exclusiva de inversión patrimonial presentada por ${data.nombre_agente}.`,
      instagram:    `🏠 ${data.tipo_propiedad} en ${data.operacion}\n📍 ${data.distrito}, ${data.canton}\n💰 $${data.precio_usd} USD\n🛏 ${data.habitaciones} hab. | 🚿 ${data.banos} baños\n📞 Contáctenos: ${data.telefono_agente}\n#BienesRaices #Lujo #Costa Rica #RamirezSandi`,
      puntos_clave: [
        `${data.habitaciones} habitaciones amplias`,
        `${data.area_construccion} m² de construcción de lujo`,
        `${data.parqueos} espacios de parqueo`,
        `${data.distrito}, ${data.canton}`,
        `Precio exclusivo: $${data.precio_usd} USD`,
      ],
    };
  }
}

module.exports = { generatePropertyContent };
