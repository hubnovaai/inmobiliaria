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
router.get('/lista', (req, res) => {
  const outputsDir = path.join(__dirname, '..', '..', 'outputs');
  if (!fs.existsSync(outputsDir)) return res.json([]);
  
  const files = fs.readdirSync(outputsDir).filter(f => f.endsWith('.json'));
  const list = files.map(file => {
    try {
      const data = JSON.parse(fs.readFileSync(path.join(outputsDir, file), 'utf8'));
      return {
        id: file.replace('.json', ''),
        ...data.property,
        portada: data.portadaPath,
        ai: data.ai
      };
    } catch (e) { return null; }
  }).filter(Boolean);
  res.json(list);
});

// ─── GET /propiedad/detalle/:id ──────────────────────────────────────────────
router.get('/detalle/:id', (req, res) => {
  const filePath = path.join(__dirname, '..', '..', 'outputs', `${req.params.id}.json`);
  if (!fs.existsSync(filePath)) return res.status(404).json({ success: false, message: 'No encontrado' });
  
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  res.json(data);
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
        nombre_agente: nombre_agente || 'Ramírez Sandi Bot',
        telefono_agente: telefono_agente || '+506 8000-0000',
        email_agente: email_agente || 'info@ramirezsandi.com'
      };

      const aiContent = await openaiService.generatePropertyContent(propertyData);

      const jsonSavePath = path.join(__dirname, '..', '..', 'outputs', `${jobId}.json`);
      fs.writeFileSync(jsonSavePath, JSON.stringify({
        property: propertyData,
        ai: aiContent,
        portadaPath: `/outputs/${path.basename(portadaPath)}`,
        extraPhotos,
        agente: { nombre: nombre_agente, telefono: telefono_agente, email: email_agente }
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
