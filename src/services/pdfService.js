'use strict';

const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

async function generatePropertyPDF(jobId, res) {
  // Load data
  const dataPath = path.join(__dirname, '..', '..', 'outputs', `${jobId}.json`);
  if (!fs.existsSync(dataPath)) {
    throw new Error('No se encontraron los datos para generar el PDF.');
  }

  const { property, ai, portadaPath, agente } = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

  const doc = new PDFDocument({ margin: 40, size: 'A4' });

  // Stream directly to response
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename=Ficha_Inmobiliaria_${jobId.substring(0,6)}.pdf`);
  doc.pipe(res);

  // Colors
  const primaryColor = '#4f46e5'; // Tailwind indigo-600
  const textColor = '#334155'; // Tailwind slate-700
  const lightBg = '#f8fafc'; // slate-50

  // 1. Encabezado
  doc.rect(0, 0, doc.page.width, 140).fill(primaryColor);
  doc.fillColor('white').font('Helvetica-Bold').fontSize(32).text('Ficha Inmobiliaria', 40, 40);
  doc.fontSize(16).font('Helvetica').text(`${property.tipo_propiedad} en ${property.operacion}`, 40, 80);
  doc.fontSize(12).text(`${property.ubicacion}, ${property.ciudad_estado}`, 40, 100);

  // Precio badge at top right
  const precioText = `$${property.precio_usd} USD`;
  doc.fontSize(24).font('Helvetica-Bold').text(precioText, doc.page.width - 300, 45, { align: 'right', width: 260 });
  if (property.precio_crc) {
    doc.fontSize(12).font('Helvetica').text(`₡${property.precio_crc} CRC`, doc.page.width - 300, 75, { align: 'right', width: 260 });
  }

  let currentY = 160;

  // 2. Portada
  try {
    const absolutePortada = path.join(__dirname, '..', '..', portadaPath);
    if (fs.existsSync(absolutePortada)) {
      doc.image(absolutePortada, 40, currentY, { width: doc.page.width - 80, height: 240, align: 'center', valign: 'center', fit: [doc.page.width - 80, 240] });
      currentY += 260;
    }
  } catch (e) {
    console.error('No se pudo cargar la portada al PDF', e);
  }

  // 3. Puntos Clave / Key Data (Bedrooms, Bathrooms, etc.)
  doc.rect(40, currentY, doc.page.width - 80, 50).fill(lightBg);
  doc.fillColor(textColor).fontSize(10).font('Helvetica-Bold');
  
  const colY = currentY + 20;
  doc.text(`Recámaras: ${property.recamaras}`, 60, colY);
  doc.text(`Baños: ${property.banos}`, 180, colY);
  doc.text(`Construcción: ${property.metros_construccion} m²`, 280, colY);
  doc.text(`Estacionam: ${property.estacionamientos}`, 420, colY);
  currentY += 70;

  // 4. Descripción AI
  doc.fillColor(primaryColor).fontSize(18).font('Helvetica-Bold').text('Descripción', 40, currentY);
  currentY += 25;
  doc.fillColor(textColor).fontSize(11).font('Helvetica').text(ai.descripcion, 40, currentY, { lineGap: 4 });
  currentY = doc.y + 20;

  // 5. Amenidades
  if (property.amenidades && property.amenidades.length > 0) {
    doc.fillColor(primaryColor).fontSize(14).font('Helvetica-Bold').text('Amenidades', 40, currentY);
    currentY += 20;
    doc.fillColor(textColor).fontSize(10).font('Helvetica');
    property.amenidades.forEach((am, i) => {
       const x = 40 + (i % 3) * 160;
       const y = currentY + Math.floor(i / 3) * 20;
       doc.text(`• ${am}`, x, y);
    });
    currentY += Math.ceil(property.amenidades.length / 3) * 20 + 20;
  }

  // 6. Contacto del Agente
  if (currentY + 120 > doc.page.height - 50) {
    doc.addPage();
    currentY = 40;
  }

  doc.rect(40, currentY, doc.page.width - 80, 100).fill(primaryColor);
  doc.fillColor('white').fontSize(14).font('Helvetica-Bold').text('Contacto del Agente', 60, currentY + 20);
  doc.fontSize(12).font('Helvetica').text(agente.nombre, 60, currentY + 45);
  doc.text(`Tel: ${agente.telefono}`, 60, currentY + 65);
  doc.text(`E-mail: ${agente.email}`, 250, currentY + 65);

  doc.end();
}

module.exports = { generatePropertyPDF };
