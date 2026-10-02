# Portfolio de Iñaki

Portfolio personal: proyectos, dibujos CSS, estudios y herramientas. Hecho con Astro y CSS/JS vanilla, sin frameworks de UI.

## Requisitos

Node.js LTS y npm.

## Uso

```sh
npm install          # instala dependencias
npm run dev          # servidor local en localhost:4321
npm run build        # genera dist/
npm run preview      # previsualiza el build
npm run tools:sprite # regenera public/tools/sprite.svg desde src/assets/tools/
```

## Estructura

```text
public/      # estáticos servidos tal cual (sprite generado, imágenes, favicon)
src/
  assets/tools/  # fuentes SVG de iconos (no se sirven; alimenta el sprite)
  components/    # UI (secciones, cards, pills, popovers)
  data/          # proyectos, dibujos, herramientas y categorías
  layouts/       # Layout y DrawLayout
  pages/         # rutas (/, /projects, /dibujos-css/..., /404)
  styles/        # reset, tokens y print
scripts/         # build-tools-sprite.mjs (generador del sprite)
```

## Notas

- Los iconos de `src/assets/tools/` no se sirven: solo existen para generar el sprite con `tools:sprite`.
- La web es estática (`dist/`), sin backend.

## Qué hay dentro

- Transiciones de vista entre páginas (ClientRouter de Astro) con animación distinta en móvil.
- Tema claro/oscuro persistente en `localStorage`.
- Dibujos hechos solo con CSS (Switch, GameCube, Pokéballs, Pikachu pixel-art, Nothing Phone).
- Iconos de herramientas en un único sprite SVG generado (`sprite.svg`); los popovers usan anchor positioning.
- Hoja de estilos de impresión (`print.css`): la web se puede imprimir o guardar en PDF.
- Datos con categorías (`projects.js`, `tools.js`) listos para filtros y para i18n futuro.

## Añadir contenido

- **Proyecto**: entrada en `src/data/projects.js` (`name`, `url`, `description`, `repository`, `image`, `hoverInset`, `tech`, `categories`) + imagen en `public/projects/{image}.webp`. Los 5 primeros salen en la home.
- **Herramienta**: entrada en `src/data/tools.js` (`id`, `name`, `icon`, `categories`, opcional `blurb` e `invert`) + SVG en `src/assets/tools/` + `npm run tools:sprite`. Sin `icon` sale monograma; con `invert: true` se adapta al tema claro.
- **Dibujo CSS**: carpeta en `src/pages/dibujos-css/{nombre}/` con `index.astro` usando `DrawLayout` + entrada en `src/data/cssDraws.js`.
- **Categoría**: clave en `categories`/`projectCategories` (+ regla de filtro en `pages/projects.astro` si es de proyectos).
