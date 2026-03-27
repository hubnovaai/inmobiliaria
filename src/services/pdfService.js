'use strict';

const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

/**
 * Genera un PDF de alta gama (Signature RS) para un activo.
 * @param {string} jobId - ID del activo/proceso
 * @param {Object} res   - Stream de respuesta Express
 */
async function generatePropertyPDF(jobId, res) {
  // ─── CARGA DE DATOS ──────────────────────────────────────────────────────────
  const outputsDir = path.join(__dirname, '..', '..', 'outputs');
  const dataPath = path.join(outputsDir, `${jobId}.json`);

  if (!fs.existsSync(dataPath)) {
    throw new Error('No se encontraron los datos para generar el dossier.');
  }

  const { property, ai, portadaPath, agente } = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  // ─── CONFIGURACIÓN DEL POSTER / DOCUMENTO ────────────────────────────────────
  const doc = new PDFDocument({ 
    margin: 0, 
    size: 'A4',
    info: {
      Title: `Dossier RS - ${property.tipo_propiedad}`,
      Author: 'Bienes Raíces Ramírez Sandi',
    }
  });

  // Stream directly to response
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=RS_Dossier_${jobId.substring(0,8)}.pdf`);
  doc.pipe(res);

  // Paleta Signature
  const colorGold    = '#d4af37';
  const colorBlack   = '#0a0a0a';
  const colorWhite   = '#ffffff';
  const colorSlate   = '#475569';
  const colorBorder  = '#1e293b';

  // ─── PÁGINA 1: PORTADA IMPACTO ───────────────────────────────────────────────
  
  // Fondo Negro Completo
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(colorBlack);

  // Logo Superior Izquierda
  doc.fillColor(colorGold).font('Helvetica-Bold').fontSize(22).text('RS', 40, 40);
  doc.fillColor(colorWhite).font('Helvetica').fontSize(9).tracking(2).text('RAMÍREZ SANDI', 80, 44);
  doc.fillColor(colorGold).fontSize(7).tracking(4).text('BIENES RAÍCES DE AUTOR', 80, 56);

  // Título Principal
  doc.fillColor(colorWhite).font('Helvetica-Bold').fontSize(38).text(property.tipo_propiedad.toUpperCase(), 40, 120, { tracking: -1 });
  doc.fillColor(colorGold).font('Helvetica-Oblique').fontSize(24).text(`en ${property.distrito || 'Ubicación Premium'}`, 40, 165);

  // Imagen de Portada (Large)
  try {
    const absolutePortada = path.join(__dirname, '..', '..', portadaPath);
    if (fs.existsSync(absolutePortada)) {
      // Draw image with a gold border
      doc.rect(0, 240, doc.page.width, 320).fill('#111111');
      doc.image(absolutePortada, 0, 240, { width: doc.page.width, height: 320, align: 'center', valign: 'center', fit: [doc.page.width, 320] });
      
      // Decorative gold lines
      doc.rect(0, 238, doc.page.width, 2).fill(colorGold);
      doc.rect(0, 560, doc.page.width, 1).fill(colorGold);
    }
  } catch (e) {
    console.error('[PDF] Error cargando portada:', e.message);
  }

  // Precios y Datos Clave (Overlay-like look below image)
  let currentY = 600;

  // Precio principal
  doc.fillColor(colorGold).font('Helvetica-Bold').fontSize(32).text(`$ ${property.precio_usd || 'Consultar'}`, 40, currentY);
  if (property.precio_crc) {
    doc.fillColor(colorSlate).font('Helvetica').fontSize(14).text(`₡ ${property.precio_crc}`, 40, currentY + 35);
  }
  
  // Categoría Operación (Venta/Alquiler)
  doc.rect(doc.page.width - 180, currentY, 140, 30).fill(colorGold);
  doc.fillColor(colorBlack).font('Helvetica-Bold').fontSize(10).text(property.operacion.toUpperCase(), doc.page.width - 180, currentY + 10, { align: 'center', width: 140 });

  // Specs de Autor
  currentY += 80;
  const specX = [40, 160, 280, 400];
  const specs = [
    { label: 'HABITACIONES', value: property.habitaciones || '0', icon: 'H' },
    { label: 'BAÑOS', value: property.banos || '0', icon: 'B' },
    { label: 'CONSTRUCCIÓN', value: `${property.area_construccion || 0}m²`, icon: 'C' },
    { label: 'PARQUEOS', value: property.parqueos || '0', icon: 'P' }
  ];

  specs.forEach((s, i) => {
    doc.fillColor(colorSlate).font('Helvetica-Bold').fontSize(7).tracking(2).text(s.label, specX[i], currentY);
    doc.fillColor(colorWhite).font('Helvetica-Bold').fontSize(16).tracking(0).text(s.value, specX[i], currentY + 12);
  });

  // Footer Pág 1
  doc.rect(0, doc.page.height - 40, doc.page.width, 40).fill('#050505');
  doc.fillColor(colorSlate).fontSize(8).text('© 2026 GRUPO RAMÍREZ SANDI | COSTA RICA', 0, doc.page.height - 25, { align: 'center', width: doc.page.width });


  // ─── PÁGINA 2: NARRATIVA Y AMENIDADES ─────────────────────────────────────────
  doc.addPage();
  doc.rect(0, 0, doc.page.width, doc.page.height).fill(colorBlack);

  // Margen decorativo dorado a la izquierda
  doc.rect(20, 40, 2, doc.page.height - 80).fill(colorGold);

  currentY = 60;
  doc.fillColor(colorGold).font('Helvetica-Bold').fontSize(18).text('NARRATIVA PATRIMONIAL', 60, currentY);
  currentY += 30;

  // Descripción AI
  doc.fillColor(colorWhite).font('Helvetica').fontSize(11).text(ai.descripcion, 60, currentY, {
    width: doc.page.width - 120,
    lineGap: 6,
    align: 'justify'
  });
  currentY = doc.y + 40;

  // Amenidades Élite
  if (property.amenidades && property.amenidades.length > 0) {
    doc.fillColor(colorGold).font('Helvetica-Bold').fontSize(14).text('DETALLES DE EXCLUSIVIDAD', 60, currentY);
    currentY += 25;
    
    // Grid de amenidades
    property.amenidades.forEach((am, i) => {
       const x = 60 + (i % 2) * 220;
       const y = currentY + Math.floor(i / 2) * 22;
       
       doc.rect(x, y + 2, 6, 6).fill(colorGold);
       doc.fillColor(colorWhite).font('Helvetica').fontSize(9).text(am.toUpperCase(), x + 15, y);
    });
    
    currentY += Math.ceil(property.amenidades.length / 2) * 22 + 40;
  }

  // Datos Técnicos Base (Location etc)
  doc.fillColor(colorGold).font('Helvetica-Bold').fontSize(14).text('COORDENADAS DEL ACTIVO', 60, currentY);
  currentY += 25;
  const locationText = `${property.distrito}, ${property.canton}, ${property.provincia}. Costa Rica.`;
  doc.fillColor(colorWhite).font('Helvetica').fontSize(10).text(locationText, 60, currentY);
  currentY += 20;
  doc.fillColor(colorSlate).fontSize(9).text(`Área Terreno: ${property.area_terreno || 0} m² / Dirección: ${property.direccion || 'Privada'}`, 60, currentY);

  // Bloque de Contacto Élite (Bottom)
  const footerY = doc.page.height - 180;
  doc.rect(40, footerY, doc.page.width - 80, 140).fill('#111111');
  doc.rect(40, footerY, doc.page.width - 80, 2).fill(colorGold);

  const innerContactY = footerY + 30;
  doc.fillColor(colorGold).font('Helvetica-Bold').fontSize(9).text('ASESORÍA PROFESIONAL', 60, innerContactY);
  doc.fillColor(colorWhite).font('Helvetica-Bold').fontSize(22).text(agente.nombre.toUpperCase(), 60, innerContactY + 15);
  doc.fillColor(colorSlate).font('Helvetica').fontSize(10).text('Representante de Autor RS', 60, innerContactY + 42);

  doc.fillColor(colorGold).fontSize(10).text('📞 ' + agente.telefono, 60, innerContactY + 70);
  doc.fillColor(colorGold).fontSize(10).text('✉ ' + agente.email, 220, innerContactY + 70);

  doc.fillColor(colorSlate).fontSize(7).text('Protocolo de Confidencialidad y Excelencia Ramírez Sandi Group.', 60, footerY + 115);

  doc.end();
}

module.exports = { generatePropertyPDF };
