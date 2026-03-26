'use strict';

const sharp  = require('sharp');
const path   = require('path');
const fs     = require('fs');

const OUTPUT_DIR = path.join(__dirname, '..', '..', 'outputs');

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

/**
 * Procesa y optimiza la imagen de portada.
 * Genera versión 1280×720 (16:9) para portada y thumbnail 480×270.
 */
async function processCoverImage(inputPath, jobId) {
  const outputFile = `cover_${jobId}.webp`;
  const outputPath = path.join(OUTPUT_DIR, outputFile);

  await sharp(inputPath)
    .resize(1280, 720, { fit: 'cover', position: 'centre' })
    .webp({ quality: 85 })
    .toFile(outputPath);

  // Thumbnail
  const thumbFile = `thumb_${jobId}.webp`;
  const thumbPath = path.join(OUTPUT_DIR, thumbFile);

  await sharp(inputPath)
    .resize(480, 270, { fit: 'cover', position: 'centre' })
    .webp({ quality: 75 })
    .toFile(thumbPath);

  return outputPath;
}

/**
 * Procesa un lote de imágenes adicionales.
 * Redimensiona a 900×600 y convierte a WebP.
 */
async function processExtraImages(files, jobId) {
  const results = [];

  for (let i = 0; i < files.length; i++) {
    const file       = files[i];
    const outputFile = `extra_${jobId}_${i + 1}.webp`;
    const outputPath = path.join(OUTPUT_DIR, outputFile);

    await sharp(file.path)
      .resize(900, 600, { fit: 'cover', position: 'centre' })
      .webp({ quality: 80 })
      .toFile(outputPath);

    results.push(outputPath);
  }

  return results;
}

module.exports = { processCoverImage, processExtraImages };
