'use strict';

const express   = require('express');
const router    = express.Router();
const path      = require('path');
const { v4: uuidv4 } = require('uuid');
const { body, validationResult } = require('express-validator');

const upload          = require('../middlewares/upload');
const openaiService   = require('../services/openai');
const imageProcessor  = require('../services/imageProcessor');

// ─── VALIDACIONES ─────────────────────────────────────────────────────────────
const propertyValidations = [
  body('tipo_propiedad').notEmpty().withMessage('Selecciona el tipo de propiedad'),
  body('operacion').isIn(['venta', 'renta']).withMessage('Operación inválida'),
  body('ubicacion').notEmpty().trim().withMessage('La ubicación es requerida'),
  body('precio').isNumeric().withMessage('El precio debe ser un número'),
  body('recamaras').isInt({ min: 0, max: 20 }).withMessage('Recámaras inválido'),
  body('banos').isInt({ min: 0, max: 20 }).withMessage('Baños inválido'),
  body('nombre_agente').notEmpty().trim().withMessage('El nombre del agente es requerido'),
  body('telefono_agente').notEmpty().trim().withMessage('El teléfono del agente es requerido'),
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
        tipo_propiedad, operacion, ubicacion, precio,
        recamaras, banos, metros_terreno, metros_construccion,
        estacionamientos, amenidades, descripcion_extra,
        nombre_agente, telefono_agente, email_agente, logo_agente_url,
      } = req.body;

      // Procesar imagen de portada con Sharp
      const portadaFile = req.files.imagen_portada[0];
      const portadaPath = await imageProcessor.processCoverImage(portadaFile.path, jobId);

      // Construir contexto para OpenAI
      const propertyData = {
        tipo_propiedad,
        operacion,
        ubicacion,
        precio: Number(precio).toLocaleString('es-MX'),
        recamaras,
        banos,
        metros_terreno:      metros_terreno      || 'N/A',
        metros_construccion: metros_construccion || 'N/A',
        estacionamientos:    estacionamientos    || '0',
        amenidades:          Array.isArray(amenidades) ? amenidades : (amenidades ? [amenidades] : []),
        descripcion_extra:   descripcion_extra   || '',
        nombre_agente,
        telefono_agente,
        email_agente:        email_agente        || '',
      };

      // Generar contenido con OpenAI
      const aiContent = await openaiService.generatePropertyContent(propertyData);

      // Renderizar resultado
      res.render('property/result', {
        title: 'Ficha Generada',
        jobId,
        property: propertyData,
        ai: aiContent,
        portadaUrl: `/outputs/${path.basename(portadaPath)}`,
        agente: { nombre: nombre_agente, telefono: telefono_agente, email: email_agente },
      });

    } catch (err) {
      console.error('[PROPERTY ERROR]', err);
      next(err);
    }
  }
);

module.exports = router;
