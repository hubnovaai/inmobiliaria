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

    // Insertar un administrador por defecto si la tabla está vacía
    const { rows } = await client.query('SELECT count(*) FROM users');
    if (parseInt(rows[0].count) === 0) {
      const defaultPassword = 'admin';
      const hash = await bcrypt.hash(defaultPassword, 10);
      await client.query(
        'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
        ['Admin Principal', 'admin@listapro.com', hash, 'admin']
      );
      console.log('👤 Usuario Default Creado -> Email: admin@listapro.com | Pass: admin');
    }

    client.release();
    console.log('🎉 Base de datos configurada correctamente.');
    process.exit(0);

  } catch (error) {
    console.error('❌ Error inicializando DB:', error);
    process.exit(1);
  }
}

initDB();
