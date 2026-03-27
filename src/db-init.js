const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const pool = require('./db');

async function initDB() {
  try {
    console.log('🚀 Conectando a PostgreSQL para inicializar el esquema...');
    
    const client = await pool.connect();
    
    const schemaPath = path.join(__dirname, 'setup-schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');

    console.log('📄 Ejecutando schema SQL...');
    await client.query(schemaSql);
    console.log('✅ Esquema verificado/creado con éxito.');

    // ── Seed: Administrador Principal ───────────────────────────────────────
    const adminHash = await bcrypt.hash('Admin2025!', 10);
    await client.query(
      `INSERT INTO users (name, email, password_hash, role, phone)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (email) DO NOTHING`,
      ['Carlos Ramírez Sandi', 'admin@ramirezsandi.com', adminHash, 'admin', '+506 8000-0001']
    );
    console.log('👑 Admin -> admin@ramirezsandi.com | Pass: Admin2025!');

    // ── Seed: Agente Inmobiliario ────────────────────────────────────────────
    const agentHash = await bcrypt.hash('Agente2025!', 10);
    await client.query(
      `INSERT INTO users (name, email, password_hash, role, phone)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (email) DO NOTHING`,
      ['María González', 'agente@ramirezsandi.com', agentHash, 'agent', '+506 8000-0002']
    );
    console.log('🏷️  Agente -> agente@ramirezsandi.com | Pass: Agente2025!');

    client.release();
    console.log('🎉 Base de datos configurada correctamente.');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error inicializando DB:', error);
    process.exit(1);
  }
}

initDB();
