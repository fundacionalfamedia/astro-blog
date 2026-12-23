# Sitio web de Fundación Alfamedia

Sitio estático construido con **Astro 7.5.1**, editado visualmente con **Pages CMS** y publicado en **Cloudflare** (todo en planes gratuitos).

## ¿Cómo se edita el contenido? (sin escribir código)

Abre [Pages CMS](https://app.pagescms.org/), inicia sesión con GitHub y selecciona este repositorio. Ahí verás dos secciones:

1. **Publicaciones y Recursos** (`src/content/blog/`): para crear, editar o borrar artículos y guías, y subir imágenes a `src/assets/blog/`.
2. **Textos y ajustes del sitio** (`src/data/site.json`): para editar portada (hero), menú superior (header), pie de página (footer), correo, Instagram, aviso de pre-lanzamiento y Directorio.

## Mapa rápido de carpetas

- `src/data/site.json` — textos globales editables desde Pages CMS.
- `src/data/programs.ts` — líneas de trabajo y públicos beneficiarios.
- `src/styles/global.css` — colores, tipografías y estilos de todo el sitio (en `:root`).
- `src/layouts/BaseLayout.astro` — plantilla común (SEO, fuentes, cabecera y pie).
- `src/components/` — piezas reutilizables (`Header.astro`, `Footer.astro`, `Logo.astro`).
- `src/pages/` — cada archivo `.astro` es una página web (`index.astro` = `/`, `nosotros.astro` = `/nosotros`, etc.).
- `src/content/blog/` — artículos en formato Markdown (`.md`).
- `public/favicon.svg` — ícono de la pestaña del navegador.
- `.pages.yml` — configuración del editor visual Pages CMS.
- `wrangler.jsonc` — configuración de publicación en Cloudflare.

## Activar el lanzamiento oficial

Cuando la fundación esté constituida y el equipo apruebe el diseño:
1. En **Pages CMS → Textos y ajustes del sitio**, desactiva **Mostrar franja superior de sitio en preparación** (`showPrelaunchBanner: false`) cuando quieran quitar el aviso superior. La indexación en buscadores (`allowIndexing`) ya está activada.
2. Si ya activaron Instagram, pega la URL en el campo **Instagram** y aparecerá automáticamente en el pie de página.
3. Si quieren activar el formulario de contacto gratis, peguen una URL de Formspree/Web3Forms en **URL de formulario externo**.

## Correr el sitio en tu computador (opcional)

Requiere Node.js 24.x:

```sh
npm ci
npm run dev
```

Luego abre `http://localhost:4321/`.

Para compilar la versión final en `dist/`:

```sh
npm run build
```
