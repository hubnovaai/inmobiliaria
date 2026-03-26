'use strict';

require('dotenv').config();

const express    = require('express');
const path       = require('path');
const morgan     = require('morgan');
const helmet     = require('helmet');
const compression = require('compression');

const indexRouter    = require('./routes/index');
const propertyRouter = require('./routes/property');
const adminRouter    = require('./routes/admin');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── SEGURIDAD ────────────────────────────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc:   ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc:    ["'self'", 'https://fonts.gstatic.com'],
      imgSrc:     ["'self'", 'data:', 'blob:'],
      scriptSrc:  ["'self'", "'unsafe-inline'"],
    },
  },
}));

// ─── MIDDLEWARES GENERALES ────────────────────────────────────────────────────
app.use(compression());
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ─── ARCHIVOS ESTÁTICOS ───────────────────────────────────────────────────────
// Servimos la carpeta public/dist donde Vite deposita el build
app.use(express.static(path.join(__dirname, '..', 'public', 'dist')));
// Fallback para servir activos de la careta 'public' directamente en desarrollo
app.use('/assets', express.static(path.join(__dirname, '..', 'public', 'assets')));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));
app.use('/outputs', express.static(path.join(__dirname, '..', 'outputs')));

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', version: '2.1.0-premium', uptime: process.uptime() });
});

// ─── RUTAS DE API ─────────────────────────────────────────────────────────────
app.use('/api', indexRouter);
app.use('/api/propiedad', propertyRouter);
app.use('/api/admin', adminRouter);

// ─── SPA FALLBACK ─────────────────────────────────────────────────────────────
app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api') || req.path.startsWith('/uploads') || req.path.startsWith('/outputs')) {
    return next();
  }
  res.sendFile(path.join(__dirname, '..', 'public', 'dist', 'index.html'));
});

// ─── MANEJO DE ERRORES (JSON) ─────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[API ERROR]', err.stack);
  const status = err.status || 500;
  res.status(status).json({
    success: false,
    error: process.env.NODE_ENV === 'production' ? 'Internal Server Error' : err.message,
    code: status,
  });
});

// ─── ARRANQUE ─────────────────────────────────────────────────────────────────
const pool = require('./db');

app.listen(PORT, '0.0.0.0', async () => {
  console.log(`\n🚀 SERVIDOR INMOBILIARIA ACTIVO — PORT: ${PORT}`);
  console.log(`📡 API & BACKEND: http://localhost:${PORT}`);
  console.log(`✨ FRONTEND (Vite Dev): http://localhost:5173\n`);
  console.log(`   Entorno: ${process.env.NODE_ENV || 'development'}`);
  
  try {
    const client = await pool.connect();
    console.log('📦 Conectado a la base de datos PostgreSQL exitosamente.');
    client.release();
  } catch (err) {
    console.error('❌ Error al conectar a PostgreSQL:', err.message);
  }
});

module.exports = app;
