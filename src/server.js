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
app.use(express.static(path.join(__dirname, '..', 'public')));
app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));
app.use('/outputs', express.static(path.join(__dirname, '..', 'outputs')));

// ─── MOTOR DE PLANTILLAS ──────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, '..', 'views'));

// ─── RUTAS ────────────────────────────────────────────────────────────────────
app.use('/', indexRouter);
app.use('/propiedad', propertyRouter);
app.use('/admin', adminRouter);

// ─── HEALTH CHECK ─────────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', version: process.env.npm_package_version || '1.0.0', uptime: process.uptime() });
});

// ─── 404 ──────────────────────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).render('error', { title: 'Página no encontrada', message: 'La ruta que buscas no existe.', code: 404 });
});

// ─── MANEJO DE ERRORES ────────────────────────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[ERROR]', err.stack);
  const status = err.status || 500;
  res.status(status).render('error', {
    title: 'Error del servidor',
    message: process.env.NODE_ENV === 'production' ? 'Algo salió mal. Intenta de nuevo.' : err.message,
    code: status,
  });
});

// ─── ARRANQUE ─────────────────────────────────────────────────────────────────
const pool = require('./db');

app.listen(PORT, '0.0.0.0', async () => {
  console.log(`✅ ListaPro corriendo en http://0.0.0.0:${PORT}`);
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
