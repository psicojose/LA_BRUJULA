# 🧭 Brújula Teen

> **Píldoras de conocimiento para adolescentes curiosos** — Una PWA instalable, offline-first, gratuita y sin tienda de apps.

![Brújula Teen](https://img.shields.io/badge/PWA-Installable-6366f1?style=for-the-badge&logo=pwa)
![Cloudflare Pages](https://img.shields.io/badge/Deploy-Cloudflare%20Pages-F38020?style=for-the-badge&logo=cloudflare)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)

## ✨ Características

| Feature | Detalle |
|---------|---------|
| 📱 **Instalable** | Se añade a pantalla de inicio como app nativa (Android/iOS) |
| 🔒 **Family Link friendly** | Sin Play Store, sin permisos extra, HTTPS gratis |
| 🎯 **Contenido curado** | 12+ tarjetas: tecnología, dinero, ciencia, pensamiento, vida |
| 🎨 **Visual** | GIFs animados + texto breve + fuente verificada |
| ⚡ **Offline-first** | Service Worker cachea todo (Workbox) |
| 🔄 **Auto-update** | Nueva versión = notificación toast para recargar |
| ♿ **Accesible** | Teclado, screen readers, reduced motion, dark mode |
| 💰 **Coste $0** | Cloudflare Pages gratis (bandwidth, builds, SSL) |

## 🚀 Inicio rápido

```bash
# 1. Clona e instala
git clone https://github.com/tuusuario/brujula-teen.git
cd brujula-teen
npm install

# 2. Desarrollo local
npm run dev          # http://localhost:3000

# 3. Build de producción
npm run build        # genera /dist

# 4. Preview local de build
npm run preview

# 5. Deploy a Cloudflare Pages (tras configurar wrangler)
npm run deploy
```

## 📝 Añadir/editar tarjetas

**Solo edita un archivo JSON:**

```bash
# 1. Añade tu imagen/GIF en:
public/images/tu-imagen.gif

# 2. Edita:
src/content/cards.json
```

```json
{
  "id": "13",
  "title": "Tu título",
  "category": "Categoría",
  "emoji": "🎯",
  "image": "/images/tu-imagen.gif",
  "text": "Tu explicación breve y clara...",
  "source": "Fuente confiable",
  "tags": ["tag1", "tag2"]
}
```

**¡Git push = deploy automático!**

## 🖼️ Generar iconos PWA

1. Abre `public/icons/generate-icons.html` en el navegador
2. Arrastra tu `icon.svg` (512×512)
3. Descarga el ZIP con todos los tamaños
4. Descomprime en `public/icons/`

## 🌐 Deploy en Cloudflare Pages (gratis, 1 click)

1. Sube el repo a GitHub
2. Entra en [dash.cloudflare.com](https://dash.cloudflare.com) → **Pages** → **Connect to Git**
3. Selecciona tu repo
4. Configuración:
   - **Build command**: `npm run build`
   - **Output directory**: `dist`
   - **Node version**: `20` (en Environment variables)
5. **Save and Deploy** → `https://brujula-teen.pages.dev`

¡Cada `git push` = nuevo deploy automático!

## 📱 Instalación en móvil

### Android (Chrome/Edge/Firefox)
1. Abre la URL en el navegador
2. Menú (⋮) → **Instalar app** / **Añadir a pantalla de inicio**
3. ¡Icono en el launcher!

### iOS (Safari)
1. Abre en Safari
2. Botón **Compartir** (□↑) → **Añadir a pantalla de inicio**
3. ¡Icono en SpringBoard!

### Family Link
- Los padres ven la app como "Chrome - Brújula Teen" en actividad
- Funciona en perfiles supervisados sin configuración extra
- Sin compras, sin ads, sin tracking

## ⌨️ Atajos de teclado

| Tecla | Acción |
|-------|--------|
| `→` / `Espacio` | Siguiente tarjeta |
| `←` | Tarjeta anterior |
| `R` | Tarjeta aleatoria |
| `S` | Barajar mazo |
| `I` | Mostrar/ocultar ayuda |

## 🎨 Personalización

### Colores (CSS variables en `index.css`)
```css
:root {
  --primary: #6366f1;      /* Color principal */
  --bg: #fafafa;           /* Fondo */
  --bg-card: #ffffff;      /* Fondo tarjetas */
}
```

### Categorías/emojis
Edita `cards.json` y los tags aparecen automáticamente en la UI.

## 📁 Estructura del proyecto

```
brujula-teen/
├── public/
│   ├── icons/           # Iconos PWA (72-512px)
│   ├── images/          # Tus GIFs/imágenes aquí
│   ├── manifest.json    # Config PWA
│   └── robots.txt
├── src/
│   ├── components/      # Card, CardDeck, InstallPrompt
│   ├── content/
│   │   └── cards.json   # ← TU CONTENIDO AQUÍ
│   ├── hooks/           # usePWA
│   ├── types/           # TypeScript interfaces
│   ├── utils/           # helpers, registerSW
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── vite.config.ts       # PWA + Workbox config
├── wrangler.toml        # Cloudflare Pages config
└── package.json
```

## 🔧 Scripts disponibles

```bash
npm run dev       # Servidor desarrollo (HMR)
npm run build     # Build producción optimizado
npm run preview   # Preview del build local
npm run deploy    # Build + deploy a Cloudflare (requiere wrangler login)
```

## 📄 Licencia

MIT — Libre para usar, modificar, compartir.

---

**Hecho con ☕ para mentes curiosas.**  
¿Sugerencias? [Abre un issue](https://github.com/tuusuario/brujula-teen/issues) o edita `cards.json` y haz PR.