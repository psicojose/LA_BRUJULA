# 📋 Flujo de trabajo - Brújula Teen

## 🎯 Resumen rápido

```
1. Pones archivos en content/
2. npm run content:build
3. npm run build
4. Arrastras dist/ a netlify.com/drop
5. ¡Lista!
```

---

## 📁 Estructura de `content/` (lo único que tocas)

```
content/
├── categories.json          # Secciones + iconos + colores
├── app-icon.svg             # Icono de la app (vectorial)
├── icons/                   # Iconos de categorías (SVG)
│   ├── economia.svg
│   ├── familia.svg
│   ├── motivacion.svg
│   └── estudios.svg
└── cards/                   # Una carpeta por tarjeta
    ├── economia-001/
    │   ├── image.jpg        # Tu foto/GIF original (cualquier tamaño)
    │   └── data.json        # Título, texto, fuente
    └── motivacion-005/
        ├── image.gif
        └── data.json
```

---

## ➕ Añadir una tarjeta nueva

### 1. Crea la carpeta
```
content/cards/economia-003/
```

### 2. Pon tu imagen
- `image.jpg` (foto) o `image.gif` (animado)
- **Cualquier resolución** (el script la optimiza a 800px max, WebP <100KB)

### 3. Crea `data.json`
```json
{
  "title": "Título de la tarjeta",
  "text": "Texto explicativo. Puede ser largo, varias líneas, lo que necesites.",
  "source": "Fuente/autor (opcional)",
  "order": 1
}
```
- `order`: orden dentro de la categoría (menor = primero)

### 4. Ejecuta
```bash
npm run content:build
```
Esto:
- ✅ Optimiza tu imagen a WebP (800px + thumbnail 200px)
- ✅ Genera `src/content.json` con todas las tarjetas
- ✅ Genera iconos PWA en todos los tamaños (72-512px)
- ✅ Genera `public/manifest.webmanifest`

### 5. Build final
```bash
npm run build
```
Genera carpeta `dist/` lista para deploy.

---

## 🎨 Cambiar icono de categoría

1. Edita `content/icons/economia.svg` (o crea nuevo SVG 200×200)
2. Ejecuta `npm run content:build` → regenera iconos PWA y manifest

---

## 🎨 Cambiar icono de la app

1. Edita `content/app-icon.svg` (SVG 512×512)
2. Ejecuta `npm run content:build` → regenera TODOS los iconos PWA

---

## 🎨 Cambiar color de categoría

Edita `content/categories.json`:
```json
{
  "id": "economia",
  "name": "Economía",
  "icon": "economia.svg",
  "color": "#059669",  // ← Cambia este hex
  "order": 1
}
```

---

## ➕ Añadir nueva categoría

1. Añade entrada en `content/categories.json`
2. Crea icono en `content/icons/nueva.svg`
3. Crea carpeta `content/cards/nueva-001/` con imagen + data.json
4. `npm run content:build`

---

## 🚀 Deploy a Netlify (manual)

### Primera vez:
1. Ve a https://app.netlify.com/drop
2. Arrastra la carpeta `dist/`
3. Te da URL: `https://nombre-aleatorio.netlify.app`

### Actualizaciones:
1. `npm run content:build && npm run build`
2. Ve a https://app.netlify.com/drop
3. Arrastra `dist/` de nuevo → **mismo URL, contenido nuevo**

---

## 📱 Instalación en móviles (cualquiera)

### Android (Chrome/Edge/Firefox):
1. Abre la URL
2. Menú (⋮) → "Instalar app" / "Añadir a pantalla de inicio"
3. Icono en launcher, funciona offline

### iOS (Safari):
1. Abre la URL
2. Botón Compartir (□↑) → "Añadir a pantalla de inicio"
3. Icono en SpringBoard

### Family Link:
- Funciona sin configuración extra
- Padres ven "Chrome - Brújula Teen" en actividad
- Sin tienda, sin permisos, sin tracking

---

## 🔄 Actualización automática en dispositivos

- La app comprueba actualizaciones al abrirse
- Si hay versión nueva → banner "Nueva versión disponible"
- Usuario toca "Actualizar" → recarga con contenido nuevo
- **No necesitas hacer nada más** tras deploy

---

## 🛠️ Comandos útiles

```bash
# Desarrollo local (con hot reload)
npm run dev

# Solo procesar contenido (imágenes + JSON)
npm run content:build

# Procesar contenido en modo watch (auto al cambiar archivos)
npm run content:watch

# Build completo para producción
npm run build

# Preview local del build
npm run preview

# Deploy recordatorio
npm run deploy:netlify
```

---

## 📝 Formato de archivos

### `content/categories.json`
```json
[
  { "id": "economia", "name": "Economía", "icon": "economia.svg", "color": "#059669", "order": 1 },
  { "id": "familia", "name": "Familia y amigos", "icon": "familia.svg", "color": "#dc2626", "order": 2 }
]
```

### `content/cards/<id>/data.json`
```json
{
  "title": "Título",
  "text": "Texto con múltiples líneas.\n\nPárrafos separados.",
  "source": "Autor/Fuente",
  "order": 1
}
```

### Imágenes soportadas
- `.jpg`, `.jpeg`, `.png` → WebP optimizado
- `.gif` → WebP animado (si es animado) o estático
- `.webp` → Se copia tal cual (asumimos ya optimizado)

---

## 🐛 Troubleshooting

| Problema | Solución |
|----------|----------|
| `npm run content:build` falla | Verifica que `content/categories.json` existe y es JSON válido |
| Imagen no aparece | Revisa que el archivo esté en `content/cards/<id>/image.jpg` |
| Cambios no se ven en móvil | 1. `npm run content:build && npm run build` 2. Re-deploy en Netlify 3. Abre app → banner update |
| Iconos PWA no se generan | Verifica `content/app-icon.svg` existe y es SVG válido |
| Categoría no sale | Revisa `id` en categories.json coincide con prefijo de carpeta (ej: `economia-001` → `economia`) |

---

## 💡 Tips

- **Nombra carpetas** como `<categoria>-<num>`: `economia-001`, `familia-003`
- **Ordena con `order`** en data.json (1, 2, 3...)
- **Imágenes**: mejor horizontales (16:10), el script las recorta si no
- **Textos**: usa saltos de línea `\n\n` para párrafos en data.json
- **Fuentes**: cita siempre la fuente original (libro, web, autor)