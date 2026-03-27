'use strict';

const express   = require('express');
const router    = express.Router();
const path      = require('path');
const { v4: uuidv4 } = require('uuid');
const { body, validationResult } = require('express-validator');

const upload          = require('../middlewares/upload');
const openaiService   = require('../services/openai');
const imageProcessor  = require('../services/imageProcessor');
const pdfService      = require('../services/pdfService');
const db              = require('../db');
const fs              = require('fs');

// ─── VALIDACIONES ─────────────────────────────────────────────────────────────
const propertyValidations = [
  body('tipo_propiedad').notEmpty(),
  body('operacion').notEmpty(),
  body('provincia').notEmpty(),
  body('canton').notEmpty(),
  body('distrito').notEmpty(),
  body('precio_usd').optional().isNumeric(),
  body('precio_crc').optional().isNumeric(),
];

// ─── GET /propiedad/lista ───────────────────────────────────────────────────
router.get('/lista', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM properties WHERE status = $1 ORDER BY created_at DESC', ['ACTIVA']);
    res.json(rows);
  } catch (err) {
    console.error('[LIST ERROR]', err);
    res.status(500).json({ success: false, message: 'Error recuperando activos' });
  }
});

// ─── GET /propiedad/detalle/:id ──────────────────────────────────────────────
router.get('/detalle/:id', async (req, res) => {
  try {
    const { rows } = await db.query('SELECT * FROM properties WHERE id = $1', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ success: false, message: 'No encontrado' });
    res.json(rows[0]);
  } catch (err) {
    console.error('[DETAIL ERROR]', err);
    res.status(500).json({ success: false, message: 'Error recuperando detalle' });
  }
});

// ─── POST /propiedad/procesar ─────────────────────────────────────────────────
router.post(
  '/procesar',
  upload.fields([
    { name: 'imagen_portada', maxCount: 1 },
    { name: 'imagenes_extra', maxCount: 9 },
  ]),
  propertyValidations,
  async (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ success: false, errors: errors.array() });
    }

    if (!req.files?.imagen_portada) {
      return res.status(422).json({ 
        success: false, 
        errors: [{ msg: 'La imagen de portada es obligatoria', path: 'imagen_portada' }] 
      });
    }

    try {
      const jobId = uuidv4();
      const {
        tipo_propiedad, operacion, idioma,
        provincia, canton, distrito, direccion,
        precio_usd, precio_crc, currency,
        habitaciones, banos, niveles, parqueos,
        area_construccion, area_terreno,
        has_patio, has_jardin,
        amenidades, descripcion_extra,
        nombre_agente, telefono_agente, email_agente
      } = req.body;

      // Procesar imagen de portada
      const portadaFile = req.files.imagen_portada[0];
      const portadaPath = await imageProcessor.processCoverImage(portadaFile.path, jobId);
      const extraPhotos = (req.files.imagenes_extra || []).map(file => `/uploads/${path.basename(file.path)}`);

      const propertyData = {
        tipo_propiedad, operacion, idioma,
        provincia, canton, distrito, direccion,
        precio_usd, precio_crc, currency,
        habitaciones, banos, niveles, parqueos,
        area_construccion, area_terreno,
        has_patio: has_patio === 'true',
        has_jardin: has_jardin === 'true',
        amenidades: Array.isArray(amenidades) ? amenidades : (amenidades ? amenidades.split(',') : []),
        descripcion_extra: descripcion_extra || '',
        status: 'ACTIVA',
        nombre_agente: nombre_agente || 'Ramirez Sandi Bot',
        telefono_agente: telefono_agente || '+506 8000-0000',
        email_agente: email_agente || 'info@ramirezsandi.com'
      };

      const aiContent = await openaiService.generatePropertyContent(propertyData);

      // Guardar en DB (o Mock)
      await db.query(`
        INSERT INTO properties (
          id, tipo_propiedad, operacion, idioma, provincia, canton, distrito,
          direccion, precio_usd, precio_crc, currency, habitaciones, banos,
          niveles, parqueos, area_construccion, area_terreno, has_patio,
          has_jardin, amenidades, descripcion_extra, status, portada_url,
          extra_photos, nombre_agente, telefono_agente, email_agente
        ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27)
      `, [
        jobId, propertyData.tipo_propiedad, propertyData.operacion, propertyData.idioma,
        propertyData.provincia, propertyData.canton, propertyData.distrito,
        propertyData.direccion, propertyData.precio_usd, propertyData.precio_crc,
        propertyData.currency, propertyData.habitaciones, propertyData.banos,
        propertyData.niveles, propertyData.parqueos, propertyData.area_construccion,
        propertyData.area_terreno, propertyData.has_patio, propertyData.has_jardin,
        JSON.stringify(propertyData.amenidades), propertyData.descripcion_extra,
        propertyData.status, `/outputs/${path.basename(portadaPath)}`,
        JSON.stringify(extraPhotos), propertyData.nombre_agente,
        propertyData.telefono_agente, propertyData.email_agente
      ]);

      // Seguimos guardando el JSON por compatibilidad legada y backup rápido
      const jsonSavePath = path.join(__dirname, '..', '..', 'outputs', `${jobId}.json`);
      fs.writeFileSync(jsonSavePath, JSON.stringify({
        property: propertyData,
        ai: aiContent,
        portadaPath: `/outputs/${path.basename(portadaPath)}`,
        extraPhotos,
        agente: { nombre: propertyData.nombre_agente, telefono: propertyData.telefono_agente, email: propertyData.email_agente }
      }, null, 2));

      res.json({
        success: true,
        jobId,
        portadaUrl: `/outputs/${path.basename(portadaPath)}`,
        ai: aiContent,
        property: propertyData
      });

    } catch (err) {
      console.error('[PROPERTY ERROR]', err);
      res.status(500).json({ success: false, message: 'Error interno al procesar la propiedad' });
    }
  }
);

// ─── GET /propiedad/pdf/:id ───────────────────────────────────────────────────
router.get('/pdf/:id', async (req, res, next) => {
  try {
    await pdfService.generatePropertyPDF(req.params.id, res);
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error generando PDF' });
  }
});

module.exports = router;
