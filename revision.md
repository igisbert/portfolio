# Revisión i18n — lista de comprobación

Lista de todo lo que queda por mirar a ojo antes de dar el i18n por bueno.
Está aquí para que no se escape nada, no para leerse de principio a fin.

Los tres pasos de abajo son el trabajo pendiente real. El resto es contexto.

Comandos: `npm run dev` (desarrollo), `npm run build` (comprueba tipos y
construye), `npm run check` (solo tipos), `npm run preview` (sirve `dist/`).

---

## 1. Smoke test manual

Ocho páginas, ordenadas por riesgo: lo primero es lo que más me preocupa. No
hace falta ver las 24, porque los tres idiomas comparten estructura.

### 1.1 Los 5 dibujos en `/en/` y `/ca/`

Es lo más delicado porque moví 3.250 líneas de esos ficheros a componentes con
un script. Ya comprobé que el CSS no se cruza entre componentes y que los tres
idiomas comparten el mismo `data-astro-cid`, pero **no he visto un píxel**.

- [x ] `/en/dibujos-css/pokeballs/`
- [x ] `/en/dibujos-css/gamecube/`
- [ x] `/en/dibujos-css/switch/` — lleva controles
- [ x] `/en/dibujos-css/pikachu/` — lleva controles
- [ x] `/en/dibujos-css/nothing-phone-3/` — lleva controles y un `<script>`
- [ x] Repetir al menos el que peor salga en `/ca/`

Mirar: que se ve igual que en español, que el degradado y los anillos no han
cambiado, y que el `<h1>` (el nombre del dibujo) sigue arriba.

### 1.2 Los controles de los dibujos (`DrawControls`)

- [x ] El deslizador de "Cambia el tamaño" mueve el dibujo de verdad
- [ x] El interruptor de "Col·lapsa els píxels" colapsa la cuadrícula
- [ x] Las muestras de color del Nothing Phone cambian el gris del dispositivo
- [ x] Las etiquetas están traducidas y **no se cortan** (tienen `nowrap`)

### 1.3 El botón del dot-matrix de `nothing-phone-3`

- [ x] Se ilumina al pulsarlo y se apaga a los 5 segundos

Su `<script>` estaba en la página y ahora vive en el componente.

### 1.4 El selector de idioma

Lo reescribí entero: era un `<select>` oculto + `<button>` con JS, ahora son
enlaces `<a>` pelados y cero JavaScript.

- [x ] El botón abre el popover
- [ x] Al elegir un idioma **navega mantendo la página** (no a la home)
- [ x] El idioma actual sale marcado con subrayado
- [ x] Al cambiar de idioma, la página no hace recarga completa

### 1.5 El tema

El `<script>` del tema se mudó a `BaseHead`, que ahora es el único sitio con
el head.

- [ x] El interruptor de tema funciona en `/ca/` y en `/en/`
- [x ] Al cambiar de idioma, el tema se conserva (no vuelve a oscuro)
- [x ] En modo claro, el texto es legible

### 1.6 Los filtros de proyectos

Su `<script>` pasó de página a componente.

- [ x] En `/en/projects` y `/ca/projects` los filtros acotan las tarjetas
- [x ] El botón activo se ve marcado
- [x ] Se comportan bien al venir de otra página con `ClientRouter`

### 1.7 El 404

- [ ] `/no-existe` sale el gato
- [ ] Su selector lleva a `/`, `/ca/` y `/en/` (a las **homes**, no a
      `/ca/404`, que no existe)
- [ ] Su "Volver" apunta a la home

### 1.8 Recorrido completo

- [ ] Home → proyectos → un dibujo → volver → otro idioma, sin 404 en ningún
      salto ni en ninguna combinación de los tres idiomas

---

## 2. Móvil a 375px

Las traducciones más largas que el español, medidas. Los contenedores con
altura fija o `nowrap` son el sitio donde revientan.

| Clave                 | es  | ca     | en  | Riesgo                                                      |
| --------------------- | --- | ------ | --- | ----------------------------------------------------------- |
| `projects.viewAll`    | 23  | **25** | 16  | **Alto** — el botón tiene `height: 42px` fijo y `gap: 2rem` |
| `projects.drawsCta`   | 29  | **36** | 27  | Medio — enlace con borde redondeado, sin altura fija        |
| `tools.zoom`          | 26  | **31** | 19  | Medio — convive con el `Switch` en la misma fila            |
| `category.desarrollo` | 10  | **15** | 11  | Bajo — pastilla dentro del popover de la herramienta        |
| `home.hello`          | 15  | 18     | 13  | Bajo — es un `h2`                                           |

- [ x] `projects.viewAll` en `/ca/` a 375px: que no parta el botón en dos líneas
- [ x] La fila del zoom en `/ca/` a 375px
- [ x] La navegación del header en `/ca/`: el popup móvil cabe

Los textos más largos del dict (`meta.home`, `meta.projects`, `meta.draws`,
91-93 caracteres) van solo en `<meta content>`, no se ven. Sin riesgo.

---

## 3. Solo se puede comprobar con servidor

En estático no hay forma de verlo en local.

- [ ] `npm run preview` y entrar en `/es/projects` → debe dar 404, con
      redirección a `/projects`. Es la protección para que el español no tenga
      dos URLs compitiendo.
- [ x] Recorrer en `preview` y comprobar que ningún enlace interno da 404.
  En `preview` los enlaces son absolutos en disco, así que es la forma más
  parecida al site real antes de desplegar.
- [ x] En el sitio ya desplegado: `/es/projects` → 404.

---

## 4. Ya comprobado (no repetir)

Verificado sobre el HTML generado tras el build:

- 25 páginas construidas (24 + `404.html`)
- `astro check`: 0 errores, 0 warnings, 2 hints
- `npm run build` encadena `astro check` antes de compilar
- 0 avisos de `[i18n]`: el chrome está completo en los tres idiomas
- `<html lang>` correcto en las 24
- `canonical` + `hreflang` es/ca/en + `x-default` correctos en las 24
- El 404 **no** emite canonical ni hreflang (a propósito)
- Sitemap con 24 URLs, sin los 404
- El selector ofrece las tres versiones de la **misma** página
- El "Volver" de un dibujo apunta al índice del idioma actual
- Los 3 idiomas de un mismo dibujo comparten `data-astro-cid`
- Ningún dibujo stylea algo de otro componente
- `:root` sale sin scope, así que las variables CSS de los dibujos aplican
- 69 pasajes con `lang="es"` en la home en catalán (contenido sin traducir)

### Ruido conocido y esperado

Dos cosas que aparecen en cada build y **no son errores**:

1. `Could not render /ca from route /ca/ as it conflicts with higher priority
route /ca`. Es `i18n.fallback` creando una ruta duplicada del índice; ambas
   escriben el mismo fichero. No silenciarlo con `prerenderConflictBehavior`,
   porque esa opción es global y taparía los conflictos de rutas reales.
2. Dos hints de tipos: `document.execCommand` obsoleto (es el fallback
   intencionado para contextos sin HTTPS) y una variable sin usar en
   `scripts/build-tools-sprite.mjs`.

---

## 5. Revisión de traducciones

- [ ] **Leer el catalán entero.** Es lo que más me he equivocado. Empieza por
      los dudosos, marcados abajo.
- [ ] Comprobar que no se ha colado español en la interfaz (el build avisa,
      pero solo de claves ausentes, no de traducciones mal escritas)

Claves donde dudo de mi catalán:

- [ ] `tools.heading` — puse "Eines que faig servir"; ¿preferirías
      "Eines que utilitzo"?
- [ ] `notification.text` — es un aviso de que las pantallas pequeñas no
      muestran bien los dibujos. En catalán pide un matiz distinto por el
      plural de "pantalles".
- [ ] `footer.rights` — "Cap dret reservat gairebé." Es la broma de "casi
      ningún derecho reservado"; confirmar que el tono funciona.
- [ ] Los 28 `category.*` — comprobar tecnicismos (fuzzing, pentesting,
      reversing, OSINT) contra lo que usa la comunidad catalana.

---

## 6. Decisión pendiente (no bloquea)

- [ ] **Comprobar enlaces internos de forma estática**: extraer todos los `href`
      internos de `dist/` en los tres idiomas y comprobar que cada uno
      corresponde a un fichero que existe. Es el fallo que introduce un i18n
      (un enlace sin localizar) y se comprueba sin navegador, con `node` y una
      regex, sin dependencias. Montable como `npm run check:links`.

---

## 7. Lo que depende de ti

- [ ] **Dominio real** para `site`. Ahora es `https://example.com`, y hasta
      que se cambie los `hreflang` y el sitemap apuntan ahí. Está horneado en
      el HTML, así que basta un rebuild. **No desplegar builds con el temporal.**
- [ ] **Contenido real**: descripciones de proyectos (22), blurbs de
      herramientas (47), experiencia, y el email de `src/utils/actions.ts`.
      Guía: están marcados con `lang="es"` en las páginas `ca`/`en`, que es
      exactamente lo que deben hacer mientras no estén traducidos.
- [ ] Cuando haya contenido real, cablearlo: `descriptionKey` / `blurbKey` y
      `src/i18n/content.ts` (ya creado, vacío y sin usar).

RESULTS:

- http://localhost:4321/es/projects/ (preview) da el 404
- 404 en ca/en: [logo de astro]404: Not Found (trailingSlash is set to "always") \n Path: /ca/cd. Sale esta página de Astro, no la nuestra.
