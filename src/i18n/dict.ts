import { DEFAULT_LOCALE, type Locale } from "./locales";

/**
 * El español es la fuente: define el conjunto de claves y sus textos.
 * `ca` y `en` son parciales a propósito: una clave ausente cae al español y
 * avisa por consola, que es la forma de detectar lo que falta.
 *
 * Solo entra aquí el *chrome*: lo que es interfaz. El contenido (descripciones
 * de proyectos, blurbs de herramientas, prosa de Studies/About/Experience)
 * vive en `content.ts`, con su propio `tContent()` y su propia marca
 * `contentLang()`.
 */
const es = {
  // Navegación
  "nav.presentation": "Presentación",
  "nav.projects": "Proyectos",
  "nav.studies": "Estudios",
  "nav.experience": "Experiencia",
  "nav.about": "Sobre mí",
  "nav.menu": "Abrir menú",
  "nav.back": "Volver",

  // Chrome global
  "lang.aria": "Idioma actual: {name}. Elegir idioma",
  "sfx.toggle": "Activar o desactivar el sonido",
  "theme.toggle": "Activar o desactivar el tema claro",
  "links.newTab": "se abre en una pestaña nueva",

  // Home
  "home.hello": "Hola, soy Iñaki",
  "home.role": "Desarrollador frontend con conocimientos de ciberseguridad",

  // Sección de proyectos (home)
  "projects.blurb": "Y si te gusta ver cosas recreadas con CSS...",
  "projects.drawsCta": "¡Échale un ojo a mis dibujos!",
  "projects.viewAll": "Ver todos los proyectos",
  "projects.visit": "Visitar {name}",
  "projects.github": "Ver el repositorio de GitHub de {name}",

  // Dibujos
  "draws.view": "Ver dibujo",
  "draws.alt": "Dibujo realizado con CSS",
  "drawsPage.title": "Dibujos CSS",
  "draw.gamecube.graphicsBy": "Graphics by",
  "draw.nothing.click": "Haz clic",
  "draws.srNote":
    "Dibujo decorativo de {name} hecho solo con CSS. Su contenido es únicamente visual.",

  // Página de proyectos
  "projectsPage.title": "Todos los proyectos",
  "projectsPage.filterAria": "Filtrar por categoría",
  "projectsPage.all": "Todos",
  "projectsPage.resultOne": "1 proyecto",
  "projectsPage.results": "{count} proyectos",

  // 404
  "notFound.title": "404 · Página no encontrada",
  "notFound.cat": "Esta dirección la ha escondido el gato debajo de la cama.",

  // Aviso de la galería
  "notification.text":
    "Algunos dibujos podrían no verse de forma óptima en pantallas pequeñas.",

  // Herramientas
  "tools.heading": "Herramientas que utilizo",
  "tool.close": "Cerrar {name}",

  // Controles de los dibujos
  "controls.size": "Modifica el tamaño",
  "controls.collapse": "Colapsa los píxeles",
  "controls.color": "Color",
  "controls.warmGray": "Gris cálido",
  "controls.pink": "Rosa",
  "controls.lavender": "Lavanda",
  "controls.lightRed": "Rojo claro",

  // Foto de perfil
  "photo.swap": "Ver otra versión de la foto",
  "photo.credit": "Imágenes generadas con Qwen Image 2.1 en local",
  "pills.webBase": "Hecho con HTML, CSS y JavaScript",

  // Contactos (bento del footer y fila del hero)
  "social.download": "Descargar CV",
  "social.copyEmail": "Copiar email",
  "social.copied": "¡Copiado!",
  "social.downloading": "Descargando…",

  // Sobre mí (títulos de las columnas)
  "about.tech": "Lo técnico",
  "about.personal": "Lo personal",

  // Footer
  "footer.rights": "Muy pocos derechos reservados.",
  "footer.madeWith": "Casi hecho a mano con",
  "footer.legal": "Aviso legal",
  "footer.noCookies":
    "Sin cookies ni analíticas, solo se guarda tu tema en el navegador.",

  // Títulos y meta descriptions de página
  "title.home": "Portfolio de Iñaki",
  "meta.home":
    "Portfolio de Iñaki Gisbert, desarrollador frontend con conocimientos de ciberseguridad.",
  "meta.projects":
    "Todos los proyectos de Iñaki Gisbert: juegos, herramientas de IA, seguridad y mucho más.",
  "meta.draws":
    "Dibujos hechos solo con CSS: Nintendo GameCube, Nothing Phone, Pikachu, Pokeballs y Switch.",
  "meta.draw": "{name}, un dibujo hecho enteramente con CSS.",

  // Categorías de herramientas
  "category.sistema-operativo": "Sistema Operativo",
  "category.seguridad": "Ciberseguridad",
  "category.pentesting": "Pentesting",
  "category.fuerza-bruta": "Fuerza bruta",
  "category.escaneo": "Escaneo y reconocimiento",
  "category.fuzzing": "Fuzzing",
  "category.explotacion": "Explotación",
  "category.redes": "Redes",
  "category.ia": "Inteligencia Artificial",
  "category.llm-local": "LLMs en local",
  "category.imagen": "Imagen generativa",
  "category.voz": "Voz y audio",
  "category.desarrollo": "Desarrollo",
  "category.editor": "Editores e IDEs",
  "category.ade": "ADEs",
  "category.terminal": "Terminal",
  "category.hardware": "Hardware",
  "category.automatizacion": "Automatización",
  "category.productividad": "Productividad",
  "category.navegadores": "Navegadores",
  "category.wifi": "Redes inalámbricas",
  "category.osint": "OSINT y reconocimiento pasivo",
  "category.diccionarios": "Diccionarios y wordlists",
  "category.agentes-ia": "Agentes de código",
  "category.video": "Vídeo generativo",
  "category.notas": "Notas y conocimiento",
  "category.monitorizacion": "Monitorización",
  "category.reversing": "Ingeniería inversa",
  "category.otros": "Otros",

  // Categorías de proyectos
  "projectCategory.ia": "Inteligencia Artificial",
  "projectCategory.juegos": "Juegos",
  "projectCategory.seguridad": "Seguridad",
  "projectCategory.galerias": "Galerías",
  "projectCategory.archivos": "Archivos",
  "projectCategory.multimedia": "Multimedia",
  "projectCategory.colecciones": "Colecciones",
  "projectCategory.idiomas": "Idiomas",
  "projectCategory.clima": "Tiempo",
} as const;

export type DictKey = keyof typeof es;

const ca: Partial<Record<DictKey, string>> = {
  "nav.presentation": "Presentació",
  "nav.projects": "Projectes",
  "nav.studies": "Estudis",
  "nav.experience": "Experiència",
  "nav.about": "Sobre mi",
  "nav.menu": "Obre el menú",
  "nav.back": "Torna",
  "lang.aria": "Idioma actual: {name}. Triar l'idioma",
  "sfx.toggle": "Activar o desactivar el so",
  "theme.toggle": "Activa o desactiva el tema clar",
  "links.newTab": "s'obre en una pestanya nova",
  "home.hello": "Hola, soc Iñaki",
  "home.role": "Desenvolupador frontend amb coneixements de ciberseguretat",
  "projects.blurb": "I si t'agrada veure coses recreades amb CSS...",
  "projects.drawsCta": "Fes-li una ullada als meus dibuixos!",
  "projects.viewAll": "Veure tots els projectes",
  "projects.visit": "Visitar {name}",
  "projects.github": "Veure el repositori de GitHub de {name}",
  "draws.view": "Veure dibuix",
  "draws.alt": "Dibuix fet amb CSS",
  "drawsPage.title": "Dibuixos CSS",
  "draw.gamecube.graphicsBy": "Graphics by",
  "draw.nothing.click": "Fes clic",
  "draws.srNote":
    "Dibuix decoratiu de {name} fet només amb CSS. El seu contingut és únicament visual.",
  "projectsPage.title": "Tots els projectes",
  "projectsPage.filterAria": "Filtrar per categoria",
  "projectsPage.all": "Tots",
  "projectsPage.resultOne": "1 projecte",
  "projectsPage.results": "{count} projectes",
  "notFound.title": "404 · Pàgina no trobada",
  "notFound.cat": "Aquesta adreça l'ha amagat el gat sota el llit.",
  "notification.text":
    "Alguns dibuixos podrien no veure's de manera òptima en pantalles petites.",
  "tools.heading": "Eines que faig servir",
  "tool.close": "Tancar {name}",
  "controls.size": "Modifica la mida",
  "controls.collapse": "Col·lapsa els píxels",
  "controls.color": "Color",
  "controls.warmGray": "Gris càlid",
  "controls.pink": "Rosa",
  "controls.lavender": "Lavanda",
  "controls.lightRed": "Vermell clar",
  "photo.swap": "Veure una altra versió de la fotografia",
  "photo.credit": "Imatges generades amb Qwen Image 2.1 en local",
  "pills.webBase": "Fet amb HTML, CSS i JavaScript",
  "social.download": "Descarregar el CV",
  "social.copyEmail": "Copiar l'email",
  "social.copied": "Copiat!",
  "social.downloading": "Descarregant…",
  "about.tech": "La part tècnica",
  "about.personal": "La part personal",
  "footer.rights": "Molt pocs drets reservats.",
  "footer.madeWith": "Quasi fet a mà amb",
  "footer.legal": "Avís legal",
  "footer.noCookies":
    "Sense cookies ni analítiques, només es desa el tema al navegador.",
  "title.home": "Portfolio d'Iñaki",
  "meta.home":
    "Portfolio d'Iñaki Gisbert, desenvolupador frontend amb coneixements de ciberseguretat.",
  "meta.projects":
    "Tots els projectes d'Iñaki Gisbert: jocs, eines d'IA, seguretat i molt més.",
  "meta.draws":
    "Dibuixos fets només amb CSS: Nintendo GameCube, Nothing Phone, Pikachu, Pokeballs i Switch.",
  "meta.draw": "{name}, un dibuix fet enterament amb CSS.",
  "category.sistema-operativo": "Sistema Operatiu",
  "category.seguridad": "Ciberseguretat",
  "category.pentesting": "Pentesting",
  "category.fuerza-bruta": "Força bruta",
  "category.escaneo": "Escaneig i reconeixement",
  "category.fuzzing": "Fuzzing",
  "category.explotacion": "Explotació",
  "category.redes": "Xarxes",
  "category.ia": "Intel·ligència Artificial",
  "category.llm-local": "LLMs en local",
  "category.imagen": "Imatge generativa",
  "category.voz": "Veu i àudio",
  "category.desarrollo": "Desenvolupament",
  "category.editor": "Editors i IDEs",
  "category.ade": "ADEs",
  "category.terminal": "Terminal",
  "category.hardware": "Maquinari",
  "category.automatizacion": "Automatització",
  "category.productividad": "Productivitat",
  "category.navegadores": "Navegadors",
  "category.wifi": "Xarxes sense fil",
  "category.osint": "OSINT i reconeixement passiu",
  "category.diccionarios": "Diccionaris i wordlists",
  "category.agentes-ia": "Agents de codi",
  "category.video": "Vídeo generatiu",
  "category.notas": "Notes i coneixement",
  "category.monitorizacion": "Monitorització",
  "category.reversing": "Enginyeria inversa",
  "category.otros": "Altres",
  "projectCategory.ia": "Intel·ligència Artificial",
  "projectCategory.juegos": "Jocs",
  "projectCategory.seguridad": "Seguretat",
  "projectCategory.galerias": "Galeries",
  "projectCategory.archivos": "Arxius",
  "projectCategory.multimedia": "Multimèdia",
  "projectCategory.colecciones": "Col·leccions",
  "projectCategory.idiomas": "Idiomes",
  "projectCategory.clima": "Temps",
};

const en: Partial<Record<DictKey, string>> = {
  "nav.presentation": "Introduction",
  "nav.projects": "Projects",
  "nav.studies": "Studies",
  "nav.experience": "Experience",
  "nav.about": "About",
  "nav.menu": "Open menu",
  "nav.back": "Back",
  "lang.aria": "Current language: {name}. Choose a language",
  "sfx.toggle": "Toggle sound",
  "theme.toggle": "Toggle light theme",
  "links.newTab": "opens in a new tab",
  "home.hello": "Hi, I'm Iñaki",
  "home.role": "Frontend developer with a cybersecurity background",
  "projects.blurb": "And if you like seeing things recreated with CSS...",
  "projects.drawsCta": "Take a look at my drawings!",
  "projects.viewAll": "See all projects",
  "projects.visit": "Visit {name}",
  "projects.github": "View the GitHub repository for {name}",
  "draws.view": "View drawing",
  "draws.alt": "Drawing made with CSS",
  "drawsPage.title": "CSS drawings",
  "draw.gamecube.graphicsBy": "Graphics by",
  "draw.nothing.click": "Click",
  "draws.srNote":
    "Decorative drawing of {name} made only with CSS. Its content is purely visual.",
  "projectsPage.title": "All projects",
  "projectsPage.filterAria": "Filter by category",
  "projectsPage.all": "All",
  "projectsPage.resultOne": "1 project",
  "projectsPage.results": "{count} projects",
  "notFound.title": "404 · Page not found",
  "notFound.cat": "The cat hid this address under the bed.",
  "notification.text":
    "Some drawings may not look their best on small screens.",
  "tools.heading": "Tools I use",
  "tool.close": "Close {name}",
  "controls.size": "Change the size",
  "controls.collapse": "Collapse the pixels",
  "controls.color": "Color",
  "controls.warmGray": "Warm gray",
  "controls.pink": "Pink",
  "controls.lavender": "Lavender",
  "controls.lightRed": "Light red",
  "photo.swap": "See another version of the photo",
  "photo.credit": "Images generated with Qwen Image 2.1 locally",
  "pills.webBase": "Built with HTML, CSS and JavaScript",
  "social.download": "Download CV",
  "social.copyEmail": "Copy email",
  "social.copied": "Copied!",
  "social.downloading": "Downloading…",
  "about.tech": "The technical side",
  "about.personal": "The personal side",
  "footer.rights": "Very few rights reserved.",
  "footer.madeWith": "Almost handmade with",
  "footer.legal": "Legal notice",
  "footer.noCookies":
    "No cookies or analytics, only your theme is stored in the browser.",
  "title.home": "Iñaki's portfolio",
  "meta.home":
    "Iñaki Gisbert's portfolio, frontend developer with a cybersecurity background.",
  "meta.projects":
    "Every project by Iñaki Gisbert: games, AI tools, security and more.",
  "meta.draws":
    "Drawings made only with CSS: Nintendo GameCube, Nothing Phone, Pikachu, Pokeballs and Switch.",
  "meta.draw": "{name}, a drawing made entirely with CSS.",
  "category.sistema-operativo": "Operating System",
  "category.seguridad": "Cybersecurity",
  "category.pentesting": "Pentesting",
  "category.fuerza-bruta": "Brute Force",
  "category.escaneo": "Scanning & Recon",
  "category.fuzzing": "Fuzzing",
  "category.explotacion": "Exploitation",
  "category.redes": "Networking",
  "category.ia": "Artificial Intelligence",
  "category.llm-local": "Local LLMs",
  "category.imagen": "Generative Image",
  "category.voz": "Voice & Audio",
  "category.desarrollo": "Development",
  "category.editor": "Editors & IDEs",
  "category.ade": "ADEs",
  "category.terminal": "Terminal",
  "category.hardware": "Hardware",
  "category.automatizacion": "Automation",
  "category.productividad": "Productivity",
  "category.navegadores": "Browsers",
  "category.wifi": "Wireless Networking",
  "category.osint": "OSINT & Passive Recon",
  "category.diccionarios": "Dictionaries & Wordlists",
  "category.agentes-ia": "Coding Agents",
  "category.video": "Generative Video",
  "category.notas": "Notes & Knowledge",
  "category.monitorizacion": "Monitoring",
  "category.reversing": "Reverse Engineering",
  "category.otros": "Other",
  "projectCategory.ia": "Artificial Intelligence",
  "projectCategory.juegos": "Games",
  "projectCategory.seguridad": "Security",
  "projectCategory.galerias": "Galleries",
  "projectCategory.archivos": "Files",
  "projectCategory.multimedia": "Multimedia",
  "projectCategory.colecciones": "Collections",
  "projectCategory.idiomas": "Languages",
  "projectCategory.clima": "Weather",
};

const DICTS: Record<Locale, Partial<Record<DictKey, string>>> = { es, ca, en };

const warned = new Set<string>();

function lookup(locale: Locale, key: DictKey): string | undefined {
  const value = DICTS[locale]?.[key];
  if (value !== undefined) return value;

  if (locale !== DEFAULT_LOCALE) {
    // Un aviso por clave, no uno por uso: en build la misma clave se pide
    // en cada página y sería ilegible.
    const token = `${locale}:${key}`;
    if (!warned.has(token)) {
      warned.add(token);
      console.warn(`[i18n] "${key}" no existe en "${locale}"; cae al español.`);
    }
  }

  return es[key];
}

/**
 * Texto en el idioma pedido, con fallback al español (nunca vacío).
 * `params` sustituye `{nombre}`; los placeholders no van nunca en manos del
 * traductor porque no son traducibles.
 */
export function t(
  locale: Locale,
  key: DictKey,
  params?: Record<string, string | number>,
): string {
  const value = lookup(locale, key) ?? key;
  if (!params) return value;
  return value.replaceAll(/\{(\w+)\}/g, (match, name: string) =>
    name in params ? String(params[name]) : match,
  );
}

/** ¿La clave está traducida en ese idioma, o cae al español? */
export function isTranslated(locale: Locale, key: DictKey): boolean {
  return DICTS[locale]?.[key] !== undefined;
}

/** Etiqueta de una categoría de herramienta a partir de su id. El id viene de
 *  los datos, así que la clave no se puede comprobar en compilación: si el id
 *  no existe en el dict se devuelve tal cual, como antes. */
export function tCategory(locale: Locale, id: string): string {
  const key = `category.${id}` as DictKey;
  return key in es ? t(locale, key) : id;
}

/** Igual, para las categorías de proyectos. */
export function tProjectCategory(locale: Locale, id: string): string {
  const key = `projectCategory.${id}` as DictKey;
  return key in es ? t(locale, key) : id;
}

/**
 * `lang` para marcar un pasaje que todavía no tiene traducción.
 *
 * La página se declara en el idioma de la URL, así que un texto español sin
 * marcar se pronunciaría con la fonética de ese idioma. Devolver `undefined`
 * omite el atributo: en español no hace falta marcar nada.
 */
export function sourceLang(locale: Locale): "es" | undefined {
  return locale === DEFAULT_LOCALE ? undefined : DEFAULT_LOCALE;
}