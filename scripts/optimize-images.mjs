import sharp from 'sharp';
import { readdir, stat, mkdir } from 'fs/promises';
import { join, extname, basename, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const CONTENT_DIR = join(__dirname, '..', 'content', 'cards');
const PUBLIC_IMAGES_DIR = join(__dirname, '..', 'public', 'images');
const MAX_WIDTH = 800;
const THUMB_WIDTH = 200;
const QUALITY = 80;

async function ensureDir(path) {
  await mkdir(path, { recursive: true });
}

async function processImage(inputPath, outputDir, cardId) {
  try {
    const ext = extname(inputPath).toLowerCase();
    if (!['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext)) {
      console.log(`  Saltando ${basename(inputPath)} (formato no soportado)`);
      return null;
    }

    const image = sharp(inputPath);
    const metadata = await image.metadata();
    const isAnimated = metadata.pages && metadata.pages > 1;

    const baseName = `${cardId}-${basename(inputPath, ext)}`;

    const mainOutput = join(outputDir, `${baseName}.webp`);
    await image
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: QUALITY, effort: 4 })
      .toFile(mainOutput);

    const thumbOutput = join(outputDir, `${baseName}-thumb.webp`);
    await sharp(inputPath)
      .rotate()
      .resize({ width: THUMB_WIDTH, withoutEnlargement: true })
      .webp({ quality: 70, effort: 4 })
      .toFile(thumbOutput);

    const stats = await stat(mainOutput);

    console.log(`  ${basename(inputPath)} -> ${baseName}.webp (${metadata.width}x${metadata.height} -> ${Math.round(stats.size/1024)}KB)`);

    return {
      original: basename(inputPath),
      webp: `${baseName}.webp`,
      thumb: `${baseName}-thumb.webp`,
      width: metadata.width || 0,
      height: metadata.height || 0,
      size: stats.size
    };
  } catch (err) {
    console.error(`  Error procesando ${inputPath}:`, err);
    return null;
  }
}

async function processAllImages() {
  await ensureDir(PUBLIC_IMAGES_DIR);
  const results = new Map();

  try {
    const cardDirs = await readdir(CONTENT_DIR);

    for (const cardDir of cardDirs) {
      const cardPath = join(CONTENT_DIR, cardDir);
      const stats = await stat(cardPath);
      if (!stats.isDirectory()) continue;

      const files = await readdir(cardPath);
      const imageFile = files.find(f => /\.(jpg|jpeg|png|gif|webp)$/i.test(f));

      if (!imageFile) {
        console.log(`  ${cardDir}: sin imagen`);
        continue;
      }

      const result = await processImage(join(cardPath, imageFile), PUBLIC_IMAGES_DIR, cardDir);
      if (result) results.set(cardDir, result);
    }
  } catch (err) {
    if (err.code !== 'ENOENT') throw err;
    console.log('  Carpeta content/cards no existe aun');
  }

  return results;
}

export { processAllImages };

if (import.meta.url === `file://${process.argv[1]}`) {
  processAllImages()
    .then(results => console.log(`\n${results.size} imagenes procesadas`))
    .catch(err => { console.error(err); process.exit(1); });
}