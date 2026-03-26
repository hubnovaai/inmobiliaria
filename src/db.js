const { Pool } = require('pg');

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres',
  database: process.env.DB_NAME || 'listapro',
  connectionTimeoutMillis: 2000,
});

// Mock Data for Development Fallback
const MOCK_DATA = {
  "SELECT NOW()": [{ now: new Date().toISOString() }],
  "SELECT id, name, email, role, phone, created_at FROM users ORDER BY created_at DESC": [
    { id: '1', name: "Agente Ramírez", email: "agente@ramirezsandi.com", role: "agent", phone: "+506 8000-0000", created_at: new Date() }
  ],
  "SELECT value FROM settings WHERE key = 'form_options'": [
    { value: { property_types: ["Casa Luxury", "Penthouse Premium", "Terreno Residencial"], amenities: ["Alberca", "Jardín", "Seguridad 24h", "Gimnasio"] } }
  ]
};

const originalQuery = pool.query.bind(pool);
pool.query = async (text, params) => {
  try {
    return await originalQuery(text, params);
  } catch (err) {
    if (text.includes('INSERT INTO users')) {
       console.log('📝 MOCK INSERT (USER):', params);
       return { rowCount: 1 };
    }
    if (text.includes('INSERT INTO settings')) {
       console.log('⚙️ MOCK INSERT (SETTINGS):', params);
       return { rowCount: 1 };
    }

    console.warn('⚠️ Base de Datos no conectada. Usando Datos de Prueba para:', text.substring(0, 50) + '...');
    const mockResult = MOCK_DATA[text] || [];
    return { rows: mockResult, rowCount: mockResult.length };
  }
};

module.exports = pool;
