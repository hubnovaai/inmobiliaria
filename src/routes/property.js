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
  body('tipo_propiedad').notEmpty().withMessage('Selecciona el tipo de propiedad'),
  body('operacion').isIn(['venta', 'renta']).withMessage('Operación inválida'),
  body('ubicacion').notEmpty().trim().withMessage('La ubicación es requerida'),
  body('ciudad_estado').notEmpty().trim().withMessage('La ciudad es requerida'),
  body('precio_usd').isNumeric().withMessage('El precio USD debe ser un número'),
  body('recamaras').isInt({ min: 0 }).withMessage('Recámaras inválido'),
  body('banos').isFloat({ min: 0 }).withMessage('Baños inválido'),
  body('nombre_agente').notEmpty().trim().withMessage('El nombre es requerido'),
  body('telefono_agente').notEmpty().trim().withMessage('El teléfono es requerido'),
  body('descripcion_extra').notEmpty().trim().withMessage('La biografía es requerida'),
];

// ─── GET /propiedad/nueva ─────────────────────────────────────────────────────
router.get('/nueva', (_req, res) => {
  res.render('property/form', {
    title: 'Nueva Propiedad',
    errors: [],
    formData: {},
  });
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
    // Validar campos
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).render('property/form', {
        title: 'Nueva Propiedad',
        errors: errors.array(),
        formData: req.body,
      });
    }

    // Verificar imagen portada
    if (!req.files?.imagen_portada) {
      return res.status(422).render('property/form', {
        title: 'Nueva Propiedad',
        errors: [{ msg: 'La imagen de portada es obligatoria', path: 'imagen_portada' }],
        formData: req.body,
      });
    }

    try {
      const jobId = uuidv4();
      const {
        tipo_propiedad, operacion, ubicacion, ciudad_estado, precio_usd, precio_crc,
        recamaras, banos, metros_terreno, metros_construccion,
        estacionamientos, amenidades, descripcion_extra,
        nombre_agente, telefono_agente, email_agente
      } = req.body;

      // Procesar imagen de portada
      const portadaFile = req.files.imagen_portada[0];
      const portadaPath = await imageProcessor.processCoverImage(portadaFile.path, jobId);
      
      // Mapear fotos extra para la respuesta web
      const extraPhotos = (req.files.imagenes_extra || []).map(file => `/uploads/${path.basename(file.path)}`);

      // Construir contexto para OpenAI
      const propertyData = {
        tipo_propiedad,
        operacion,
        ubicacion,
        ciudad_estado,
        precio_usd: Number(precio_usd).toLocaleString('en-US'),
        precio_crc: precio_crc ? Number(precio_crc).toLocaleString('es-CR') : '',
        recamaras,
        banos,
        metros_terreno:      metros_terreno      || '0',
        metros_construccion: metros_construccion || '0',
        estacionamientos:    estacionamientos    || '0',
        amenidades:          Array.isArray(amenidades) ? amenidades : (amenidades ? [amenidades] : []),
        descripcion_extra:   descripcion_extra   || '',
        nombre_agente,
        telefono_agente,
        email_agente:        email_agente        || '',
      };

      // Generar contenido con OpenAI
      const aiContent = await openaiService.generatePropertyContent(propertyData);

      // Guardar contexto en JSON para que el PDF endpoint pueda leerlo
      const jsonSavePath = path.join(__dirname, '..', '..', 'outputs', `${jobId}.json`);
      fs.writeFileSync(jsonSavePath, JSON.stringify({
        property: propertyData,
        ai: aiContent,
        portadaPath: `/outputs/${path.basename(portadaPath)}`,
        extraPhotos,
        agente: { nombre: nombre_agente, telefono: telefono_agente, email: email_agente }
      }, null, 2));

      // Renderizar resultado
      res.render('property/result', {
        title: 'Ficha Generada',
        jobId,
        property: propertyData,
        ai: aiContent,
        portadaUrl: `/outputs/${path.basename(portadaPath)}`,
        extraPhotos,
        agente: { nombre: nombre_agente, telefono: telefono_agente, email: email_agente },
      });

    } catch (err) {
      console.error('[PROPERTY ERROR]', err);
      next(err);
    }
  }
);

// ─── GET /propiedad/pdf/:id ───────────────────────────────────────────────────
router.get('/pdf/:id', async (req, res, next) => {
  try {
    await pdfService.generatePropertyPDF(req.params.id, res);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
