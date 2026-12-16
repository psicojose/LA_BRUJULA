import { readFile, writeFile, mkdir, readdir, stat, copyFile } from 'fs/promises';
import { join, extname, basename, dirname } from 'path';
import { fileURLToPath } from 'url';
import { processAllImages } from './optimize-images.mjs';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const CONTENT_DIR = join(__dirname, '..', 'content');
const PUBLIC_DIR = join(__dirname, '..', 'public');
const SRC_DIR = join(__dirname, '..', 'src');

async function ensureDir(path) {
  await mkdir(path, { recursive: true });
}

async function readJson(path) {
  try {
    const content = await readFile(path, 'utf-8');
    return JSON.parse(content.replace(/^\uFEFF/, ''));
  } catch {
    return null;
  }
}

async function generatePwaIcons(svgPath, outputDir) {
  const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
  const svgBuffer = await readFile(svgPath);
  for (const size of sizes) {
    const pngPath = join(outputDir, `icon-${size}.png`);
    await sharp(svgBuffer).resize(size, size).png().toFile(pngPath);
  }
  await copyFile(svgPath, join(outputDir, 'icon.svg'));
  console.log(`  ${sizes.length} iconos PWA generados`);
}

async function generateManifest(categories, outputPath) {
  const manifest = {
    name: 'Brujula Teen',
    short_name: 'Brujula',
    description: 'Pildoras de conocimiento para adolescentes curiosos',
    theme_color: '#6366f1',
    background_color: '#fafafa',
    display: 'standalone',
    orientation: 'portrait',
    scope: '/',
    start_url: '/',
    lang: 'es',
    icons: [
      { src: '/icons/icon-72.png', sizes: '72x72', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-96.png', sizes: '96x96', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-128.png', sizes: '128x128', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-144.png', sizes: '144x144', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-152.png', sizes: '152x152', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-384.png', sizes: '384x384', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
    ],
    screenshots: [
      { src: '/screenshots/home.png', sizes: '1080x1920', type: 'image/png', form_factor: 'narrow', label: 'Pantalla principal' },
      { src: '/screenshots/card.png', sizes: '1080x1920', type: 'image/png', form_factor: 'narrow', label: 'Tarjeta de contenido' }
    ],
    shortcuts: categories.slice(0, 4).map((cat) => ({
      name: cat.name,
      short_name: cat.name,
      description: `Ver ${cat.name}`,
      url: `/?category=${cat.id}`,
      icons: [{ src: `/icons/${cat.icon}`, sizes: '192x192' }]
    }))
  };
  await writeFile(outputPath, JSON.stringify(manifest, null, 2));
  console.log(`  manifest.webmanifest generado`);
}

async function buildContent() {
  console.log('\nConstruyendo contenido...\n');

  const categoriesPath = join(CONTENT_DIR, 'categories.json');
  const categories = await readJson(categoriesPath);
  if (!categories || categories.length === 0) {
    console.error('No se encontro content/categories.json o esta vacio');
    process.exit(1);
  }
  console.log(`  ${categories.length} categorias cargadas`);

  const imageResults = await processAllImages();
  console.log(`  ${imageResults.size} tarjetas con imagen`);

  const cards = [];
  const cardDirs = await readdir(join(CONTENT_DIR, 'cards')).catch(() => []);

  for (const cardDir of cardDirs) {
    const cardPath = join(CONTENT_DIR, 'cards', cardDir);
    if (!(await stat(cardPath)).isDirectory()) continue;

    const dataPath = join(cardPath, 'data.json');
    const data = await readJson(dataPath);
    if (!data) {
      console.log(`  ${cardDir}: sin data.json`);
      continue;
    }

    const imgResult = imageResults.get(cardDir);
    if (!imgResult) {
      console.log(`  ${cardDir}: sin imagen procesada`);
      continue;
    }

    const categoryId = cardDir.split('-')[0];
    const category = categories.find(c => c.id === categoryId);
    if (!category) {
      console.log(`  ${cardDir}: categoria "${categoryId}" no existe en categories.json`);
      continue;
    }

    cards.push({
      id: cardDir,
      categoryId,
      title: data.title,
      text: data.text,
      source: data.source,
      image: imgResult.webp,
      thumb: imgResult.thumb,
      width: imgResult.width,
      height: imgResult.height,
      order: data.order ?? 0,
      createdAt: new Date().toISOString()
    });
    console.log(`  ${cardDir}: "${data.title}"`);
  }

  cards.sort((a, b) => {
    const catA = categories.find(c => c.id === a.categoryId)?.order ?? 999;
    const catB = categories.find(c => c.id === b.categoryId)?.order ?? 999;
    if (catA !== catB) return catA - catB;
    return a.order - b.order;
  });

  const manifest = {
    version: Date.now(),
    generatedAt: new Date().toISOString(),
    categories: categories.sort((a, b) => a.order - b.order),
    cards
  };

  await ensureDir(SRC_DIR);
  await writeFile(join(SRC_DIR, 'content.json'), JSON.stringify(manifest, null, 2));
  console.log(`  src/content.json generado (${cards.length} tarjetas)`);

  // Copiar a public/ para que Vite lo copie a dist/ y el Worker lo sirva
  await ensureDir(PUBLIC_DIR);
  await writeFile(join(PUBLIC_DIR, 'content.json'), JSON.stringify(manifest, null, 2));
  console.log(`  public/content.json generado (${cards.length} tarjetas)`);

  const appIconPath = join(CONTENT_DIR, 'app-icon.svg');
  const iconsDir = join(PUBLIC_DIR, 'icons');
  await ensureDir(iconsDir);
  try {
    await generatePwaIcons(appIconPath, iconsDir);
  } catch {
    console.log('  No se encontro content/app-icon.svg, saltando iconos PWA');
  }

  await generateManifest(categories, join(PUBLIC_DIR, 'manifest.webmanifest'));

  console.log('\nBuild de contenido completado\n');
  return manifest;
}

async function watchMode() {
  console.log('Modo watch activado (Ctrl+C para salir)\n');
  const chokidar = await import('chokidar');
  const watcher = chokidar.watch(CONTENT_DIR, { ignored: /node_modules/, persistent: true });

  let debounce;
  watcher.on('all', (event, path) => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      console.log(`\nCambio detectado: ${event} - ${path}`);
      buildContent().catch(console.error);
    }, 300);
  });
}

const args = process.argv.slice(2);
if (args.includes('--watch') || args.includes('-w')) {
  await buildContent();
  await watchMode();
} else {
  await buildContent();
}