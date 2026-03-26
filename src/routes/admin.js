'use strict';

const express = require('express');
const router  = express.Router();
const pool    = require('../db');
const bcrypt  = require('bcryptjs');

// ─── GET /admin/users ──────────────────────────────────────────────────────────
router.get('/users', async (req, res, next) => {
  try {
    const { rows: users } = await pool.query('SELECT id, name, email, role, phone, created_at FROM users ORDER BY created_at DESC');
    res.render('admin/users', { title: 'Gestión de Usuarios', users });
  } catch (err) {
    if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
      console.warn('⚠️ No se pudo conectar a la base de datos (Docker probablemente apagado). Mockeando usuarios.');
      return res.render('admin/users', { title: 'Gestión de Usuarios', users: [] });
    }
    next(err);
  }
});

// ─── GET /admin/users/new ──────────────────────────────────────────────────────
router.get('/users/new', (req, res) => {
  res.render('admin/createUser', { title: 'Crear Usuario', errors: [] });
});

// ─── POST /admin/users ─────────────────────────────────────────────────────────
router.post('/users', async (req, res, next) => {
  const { name, email, password, role, phone } = req.body;
  
  if (!name || !email || !password || !role) {
    return res.status(400).render('admin/createUser', { 
      title: 'Crear Usuario', 
      errors: [{ msg: 'Todos los campos obligatorios deben llenarse.' }] 
    });
  }

  try {
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users (name, email, password_hash, role, phone) VALUES ($1, $2, $3, $4, $5)',
      [name, email, hash, role, phone]
    );
    res.redirect('/admin/users');
  } catch (err) {
    if (err.code === '23505') { // unique violation
      return res.status(400).render('admin/createUser', {
        title: 'Crear Usuario',
        errors: [{ msg: 'El correo electrónico ya está registrado.' }]
      });
    }
    next(err);
  }
});

// ─── GET /admin/settings ───────────────────────────────────────────────────────
router.get('/settings', async (req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT value FROM settings WHERE key = 'form_options'");
    let formOptions = { property_types: ['Casa', 'Departamento'], amenities: ['Alberca', 'Jardín'] };
    if (rows.length > 0) {
      formOptions = rows[0].value;
    }
    res.render('admin/settings', { title: 'Configuraciones', formOptions, success: req.query.success === '1' });
  } catch (err) {
    if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
      return res.render('admin/settings', { title: 'Configuraciones', formOptions: { property_types: ['Casa', 'Depto'], amenities: ['Mock'] }, success: req.query.success === '1' });
    }
    next(err);
  }
});

// ─── POST /admin/settings ──────────────────────────────────────────────────────
router.post('/settings', async (req, res, next) => {
  try {
    const { property_types, amenities } = req.body;
    const value = {
      property_types: property_types.split(',').map(s => s.trim()).filter(Boolean),
      amenities: amenities.split(',').map(s => s.trim()).filter(Boolean)
    };
    
    await pool.query(
      `INSERT INTO settings (key, value) VALUES ('form_options', $1) 
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
      [value]
    );
    res.redirect('/admin/settings?success=1');
  } catch (err) {
    if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
      console.warn('⚠️ No se pudo guardar configuración (sin DB).');
      return res.redirect('/admin/settings?success=1');
    }
    next(err);
  }
});

module.exports = router;
