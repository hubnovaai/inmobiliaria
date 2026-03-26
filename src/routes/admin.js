'use strict';

const express = require('express');
const router  = express.Router();
const pool    = require('../db');
const bcrypt  = require('bcryptjs');

// ─── GET /admin/users ──────────────────────────────────────────────────────────
router.get('/users', async (req, res, next) => {
  try {
    const { rows: users } = await pool.query('SELECT id, name, email, role, phone, created_at FROM users ORDER BY created_at DESC');
    res.json({ success: true, users });
  } catch (err) {
    if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
      return res.json({ success: false, users: [], message: 'Database disconnected' });
    }
    next(err);
  }
});

// ─── POST /admin/users ─────────────────────────────────────────────────────────
router.post('/users', async (req, res, next) => {
  const { name, email, password, role, phone } = req.body;
  
  if (!name || !email || !password || !role) {
    return res.status(400).json({ success: false, message: 'Faltan campos obligatorios' });
  }

  try {
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users (name, email, password_hash, role, phone) VALUES ($1, $2, $3, $4, $5)',
      [name, email, hash, role, phone]
    );
    res.json({ success: true, message: 'Usuario creado correctamente' });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(400).json({ success: false, message: 'El correo ya está registrado' });
    }
    next(err);
  }
});

// ─── GET /admin/settings ───────────────────────────────────────────────────────
router.get('/settings', async (req, res, next) => {
  try {
    const { rows } = await pool.query("SELECT value FROM settings WHERE key = 'form_options'");
    let formOptions = { property_types: ['Casa', 'Departamento'], amenities: ['Alberca', 'Jardín'] };
    if (rows.length > 0) formOptions = rows[0].value;
    res.json({ success: true, formOptions });
  } catch (err) {
    next(err);
  }
});

// ─── POST /admin/settings ──────────────────────────────────────────────────────
router.post('/settings', async (req, res, next) => {
  try {
    const { property_types, amenities } = req.body;
    const value = {
      property_types: Array.isArray(property_types) ? property_types : property_types.split(',').map(s => s.trim()),
      amenities: Array.isArray(amenities) ? amenities : amenities.split(',').map(s => s.trim())
    };
    
    await pool.query(
      `INSERT INTO settings (key, value) VALUES ('form_options', $1) 
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value`,
      [value]
    );
    res.json({ success: true, message: 'Configuración guardada' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
