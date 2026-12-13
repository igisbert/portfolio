import { DEFAULT_LOCALE, type Locale } from "./locales";
import { sourceLang } from "./dict";

/**
 * Textos de contenido: descripciones de proyectos, blurbs de herramientas,
 * descripciones de los dibujos y la prosa de las secciones de la home.
 *
 * Separado de `dict.ts` a propósito. Allí vive el *chrome* (interfaz), que es
 * estable y está ya en los tres idiomas. Aquí vive el contenido, que se
 * reescribe mucho más a menudo, y así los dos no se mezclan ni en el fichero
 * ni en el diff.
 *
 * Sigue el mismo patrón que `dict.ts`: `es` define el conjunto de claves y
 * `ca`/`en` son parciales a propósito, de modo que una clave que falte cae al
 * español y avisa por consola en cada build.
 *
 * ---
 *
 * CÓMO SE USA
 *
 * 1. La clave se deriva del slug que ya existe en los datos, así que no hay
 *    que añadir ningún campo al esquema:
 *
 *      projectDescriptionKey(image)   →  "project.machiverse.description"
 *      toolBlurbKey(id)               →  "tool.kali.blurb"
 *      drawDescriptionKey(link)       →  "draw.gamecube.description"
 *
 *    Las claves de las secciones (about, experience, studies) se escriben a
 *    mano en los componentes, con el mismo patrón `zona.nº.texto`.
 *
 * 2. El componente pinta el texto y, si la clave aún no está traducida, marca
 *    el pasaje como español:
 *
 *      <p lang={contentLang(locale, key)}>{tContent(locale, key)}</p>
 *
 * 3. En cuanto la clave exista en `ca`/`en`, `contentLang()` devuelve
 *    `undefined` y el `lang="es"` desaparece solo.
 *
 * NINGUNA CLAVE CAE AL VALOR ANTERIOR: el texto vive aquí, en tres idiomas.
 */

export const es = {
  // ── Descripciones de proyectos (slug = `image` de projects.js) ──
  "project.stablediffusioncppui.description":
    "Aplicación de escritorio para generar imágenes con StableDiffusionCpp. Soporta generación desde texto, image2image, inpainting con máscara y escalado. Permite guardar modelos, parámetros y prompts para reutilizarlos con un clic, y mejorar los prompts con la API de Gemini.",
  "project.naturalffmpeg.description":
    "Programa de escritorio para usar FFmpeg con lenguaje natural gracias a la API de Gemini. Permite añadir ficheros y vídeos, escribir un prompt y generar el comando correspondiente. Incluye presets, historial de comandos guardados y un sistema RAG que inyecta documentación de FFmpeg en el prompt.",
  "project.xssjuego.description":
    "Juego para aprender sobre vulnerabilidades XSS. Se te presentan siete escenarios con vulnerabilidades XSS, cada vez más difíciles, y debes explotarlas para avanzar al siguiente nivel. Los ejercicios son variados y cuentan con tres pistas para ayudarte a resolverlos.",
  "project.randokemon.description":
    "Juego de combates de Pokémon donde los combatientes y sus ataques son generados de forma aleatoria. Combates rápidos 1v1, cuando un Pokémon se debilita se generan otros dos y sigues jugando. Datos y sprites obtenidos con la PokéAPI, música generada por Suno.",
  "project.lowvram.description":
    "Página web para mostrar qué se puede hacer y qué no utilizando modelos de Inteligencia Artificial de pesos abiertos con una tarjeta gráfica con 8 GB de VRAM. Se muestra el uso de LLM, modelos de difusión, modelos de audio, modelos de vídeo, modelos de embeddings y más.",
  "project.meowmory.description":
    "Juego de memoria con fotos de mi gato. Se muestran varias fotos de mi gato boca abajo y debes hacer coincidir las parejas. Cuenta con tres niveles, cada vez más difíciles, y un sistema de puntuación para que puedas competir contigo mismo.",
  "project.mdvquotes.description":
    "Colección de frases del podcast Mínimo de Veterano. Puedes filtrar por participante o buscar texto en las frases. También puedes generar imágenes con las frases para compartirlas en redes sociales, tanto en formato vertical como horizontal.",
  "project.whisperweb.description":
    "Aplicación web para transcribir audio a texto utilizando los modelos 'Tiny', 'Base' y 'Small' de Whisper. Soporta varios idiomas. Todo funciona en el navegador, no se envía ningún dato a servidores externos.",
  "project.pixelodia.description":
    "Juego de adivinar canciones escuchando solo un pequeño fragmento de la canción. Al acertar despixelas la imagen de la canción y pasas a la siguiente. Puedes ver tus estadísticas para ver cuántas has acertado y en qué intento. Música e imágenes obtenidas de la API de iTunes.",
  "project.imodify.description":
    "Aplicación de línea de comandos para procesar imágenes. Permite redimensionar, recortar, rotar, cambiar el formato, la calidad y aplicar filtros a las imágenes. También permite borrar el fondo de las imágenes utilizando inteligencia artificial. Todo funciona en tu dispositivo.",
  "project.humblescreenrecorder.description":
    "Aplicación de grabación de pantalla para crear vídeos de lo que se muestra en tu pantalla. Permite grabar una pestaña de tu navegador, una aplicación o el escritorio completo. Permite recortar el vídeo antes de descargar.",
  "project.newqr.description":
    "Aplicación de línea de comandos para generar códigos QR. Permite generar códigos QR de texto, URL, vCard, Wi-Fi y más. Puedes guardarlo como imagen PNG o SVG.",
  "project.cryptopassword.description":
    "Generador de contraseñas seguras. Permite crear contraseñas criptográficamente seguras utilizando la API de Crypto del navegador. Puedes personalizar la longitud, incluir caracteres especiales, números y letras mayúsculas y minúsculas.",
  "project.guessthearena.description":
    "Pequeño juego de tipo quiz donde debes adivinar en qué pabellón juega cada equipo de la NBA. Se te muestran varias opciones y debes elegir la correcta. Al final se te muestra tu puntuación y puedes compartir el resultado en redes sociales.",
  "project.recetas.description":
    "Web donde guardo mis recetas de cocina. Puedes filtrar por categorías o filtrar por texto. Las recetas, escritas en Markdown, se muestran en una página individual con los ingredientes, pasos a seguir y consejos. Se incluye un gráfico de macros por cada receta.",
  "project.jueguitos.description":
    "Recopilación de mis juegos de Steam. Se muestran los 20 juegos más jugados y los juegos que he completado.",
  "project.nothingweather.description":
    "Aplicación del clima con el lenguaje de diseño de Nothing. Utiliza la fuente NDot y usa una 'display matrix' para mostrar el icono del tiempo.",
  "project.translatorapi.description":
    "Adaptación de Google Translate usando la Translator API de Chrome. Permite traducir texto entre varios idiomas utilizando la inteligencia artificial que incluye Chrome.",
  "project.pdfunite.description":
    "Aplicación de línea de comandos para unir varios archivos PDF en uno solo. Permite unir archivos PDF de forma rápida y sencilla desde la terminal sin depender de servicios de terceros.",
  "project.hashtool.description":
    "Herramienta de escritorio para comparar y calcular hashes de archivos. Permite calcular los hashes de una cadena de texto o un archivo.",
  "project.minimofm.description":
    "Reproductor del podcast Mínimo de Veterano para escuchar todos los episodios, incluidos los que no están en plataformas como Spotify. Permite escuchar los episodios, tener un seguimiento de los que has escuchado y guardar tus favoritos.",
  "project.machiverse.description":
    "Galería de imágenes generadas con FaceFusion, incluyendo la cara de Javier Machicado en personajes famosos y grandes celebridades de la historia.",
  "project.gatoleria.description":
    "Galería muy simple de fotos de mi gato. Cincuenta y dos fotos de mi gato en diferentes poses y situaciones.",

  // ── Blurbs de herramientas (slug = `id` de tools.js) ──
  "tool.windows.blurb": "Sistema para jugar y tareas del día a día.",
  "tool.linux.blurb":
    "Sistema libre para desarrollar, auditar y trastear sin límites.",
  "tool.wsl2.blurb":
    "Windows Subsystem for Linux, para tener Linux dentro de Windows.",
  "tool.android.blurb":
    "Sistema móvil de día a día, con Termux por si hace falta.",
  "tool.kali.blurb": "Distro con todo el arsenal de auditoría preinstalado.",
  "tool.vscode.blurb":
    "El editor que uso para todo, con una extensión para casi cada lenguaje.",
  "tool.vivaldi.blurb":
    "Navegador europeo con AdBlock y modo oscuro integrados.",
  "tool.firefox.blurb":
    "Navegador de código abierto con una gran cantidad de extensiones.",
  "tool.antigravity-ide.blurb":
    "IDE con IA integrada para programar acompañado.",
  "tool.pinokio.blurb": "Instalador en un clic para apps de IA en local.",
  "tool.opencode.blurb": "Agente de código en terminal que programa contigo.",
  "tool.pi.blurb": "Agente minimalista y personalizable en terminal.",
  "tool.facefusion.blurb": "Sustituye caras en fotos y vídeos usando IA.",
  "tool.nodejs.blurb":
    "Runtime de JavaScript para scripts, servidores y automatizaciones.",
  "tool.voicebox.blurb": "Clonación y generación de voz con IA.",
  "tool.git.blurb":
    "Control de versiones y base de mis flujos con hooks y CI.",
  "tool.whisper.blurb": "Transcripción de voz a texto corriendo en local.",
  "tool.llamacpp.blurb": "LLMs en local, sin nube ni límites.",
  "tool.stablediffusioncpp.blurb":
    "Generación de imagen con IA en local, ligera y rápida.",
  "tool.comfyui.blurb":
    "Flujos visuales por nodos para generar imagen con IA.",
  "tool.ollama.blurb": "Modelos en local de forma gráfica y sencilla.",
  "tool.zed.blurb": "Editor rápido y minimalista, cero distracciones.",
  "tool.obsidian.blurb":
    "Segundo cerebro: notas Markdown enlazadas entre sí.",
  "tool.docker.blurb":
    "Contenedores que se montan igual en tu máquina y en el servidor.",
  "tool.tokscale.blurb": "Monitor del consumo de tokens de tus modelos.",
  "tool.windows-terminal.blurb":
    "La consola de Windows con pestañas, paneles y aceleración por GPU.",
  "tool.nmap.blurb":
    "Escáner de puertos para ver qué servicios expone cada máquina.",
  "tool.hashcat.blurb": "Crackeo de hashes a velocidad de GPU.",
  "tool.hydra.blurb":
    "Fuerza bruta contra inicios de sesión de servicios de red.",
  "tool.john.blurb": "Descifrador de contraseñas por fuerza bruta.",
  "tool.sqlmap.blurb":
    "Detecta y explota inyecciones SQL de forma automática.",
  "tool.wfuzz.blurb": "Fuzzer web flexible para contenido y parámetros.",
  "tool.ffuf.blurb": "Fuzzing web rapidísimo para rutas y subdominios.",
  "tool.gobuster.blurb":
    "Enumerador de directorios, ficheros y subdominios por diccionario.",
  "tool.subfinder.blurb": "Enumeración pasiva de subdominios.",
  "tool.metasploit-framework.blurb":
    "Framework de explotación con miles de módulos.",
  "tool.dalfox.blurb": "Como SQLMap pero para XSS: detecta y explota.",
  "tool.raspbian.blurb":
    "Equipo doméstico que uso como servidor, laboratorio o lo que toque.",
  "tool.apktool.blurb": "Descompila y reensambla apps Android.",
  "tool.wireguard.blurb":
    "VPN ligera que no se cae al cambiar de red.",
  "tool.wafw00f.blurb": "Detecta qué firewall protege cada web.",
  "tool.wpscan.blurb": "Auditoría de WordPress: temas, plugins y usuarios.",
  "tool.whatweb.blurb":
    "Huella digital de webs: qué hay detrás de cada sitio.",
  "tool.netcat.blurb": "La navaja suiza del TCP: conexiones y transferencias.",
  "tool.seclists.blurb": "La colección de wordlists para todo lo demás.",
  "tool.airgeddon.blurb":
    "Auditoría de redes Wi-Fi: captura de tráfico, cracking y evil twin.",
  "tool.humble.blurb":
    "Inspecciona las cabeceras HTTP de un sitio y te dice qué delatan.",
  "tool.katana.blurb": "Crawler rápido para mapear la superficie web.",
  "tool.orca.blurb":
    "Orquestador de agentes de código en paralelo, cada uno en su worktree de git.",
  "tool.t3code.blurb":
    "Interfaz unificada para controlar tus agentes de código.",

  // ── Descripciones de los dibujos CSS (slug = `link` de cssDraws.js) ──
  "draw.pokeballs.description": "Las cuatro Pokéballs de toda la vida.",
  "draw.gamecube.description":
    "La consola completa, con sus puertos y ranuras de memoria.",
  "draw.switch.description":
    "Los dos joycons y la pantalla, con brillos y reflejos.",
  "draw.pikachu.description": "Pikachu dibujado pixel a pixel.",
  "draw.nothing-phone-3.description":
    "El trío de cámaras y la 'dot-matrix' de la parte trasera del Nothing Phone (3).",

  // ── Sobre mí ──
  "about.tech.1":
    "Empecé a trastear con teléfonos Android por gusto y curiosidad. Me gustaba ver que podía ampliar las capacidades de mi teléfono con mods, kernels y custom roms. Después de brickear y arreglar incontables veces mi móvil, incluso llegué a crear mi propia ROM para el Galaxy S3 utilizando una base cocinada por la comunidad. Modifiqué las aplicaciones del sistema para darles un estilo propio, creé mis propios iconos, inyecté mods en la aplicación de ajustes para extender las funcionalidades del móvil y, al final, mi teléfono tenía un aspecto y características únicas.",
  "about.tech.2":
    "Durante esa época también empecé a crear tutoriales y a prestar ayuda en conocidos foros de la época. Ayudé a muchas personas a no tropezar con las mismas piedras que yo. Aunque no todo el mundo era amable ni agradecido, me resultaba muy gratificante ayudar a la gente y verla contenta con el resultado conseguido.",
  "about.tech.3":
    "Durante el periplo por la 'scene' de Android empecé a estudiar desarrollo web. El aula me dio la base, pero lo que de verdad me hizo aprender fue la práctica y el investigar por mi cuenta, como a todo el mundo.",
  "about.tech.4":
    "Actualmente con los agentes de Inteligencia Artificial se ha democratizado el código, cualquier persona con ganas y curiosidad puede crear una web o una pequeña aplicación que funcione. Y aunque esto me parece maravilloso, una persona con conocimientos tiene más facilidad para guiar al agente por el camino correcto, tiene un vocabulario más preciso para describir lo que quiere y sabe ponerle guardarraíles a la IA para que no haga cosas que no queremos. Y lo más importante, si se acaban los tokens o el modelo no es capaz de hacer una tarea, si se tienen los conocimientos necesarios, uno mismo puede continuar sin atascarse.",
  "about.personal.1":
    "Juego a baloncesto desde los doce años. Un amigo del colegio me engañó para que vaya a jugar y acabé enganchado. No solo por el placer de meter la pelotita en el aro, si no por toda la gente que he conocido, los momentos, las risas, las experiencias y todos estos rollos. Si fuese niño otra vez volvería a elegir el basket, aunque mis rodillas no comparten esta opinión.",
  "about.personal.2":
    "También juego a videojuegos desde que tengo memoria. Un buen día una Super Nintendo apareció en mi casa y me fascinó el hecho de poder jugar con un monigote que estaba en la pantalla. Varias consolas y muchos juegos han pasado por mis manos desde entonces, hasta que descubrí hace años las bondades de jugar en PC y Steam y, salvo hecatombe, no me sacan de aquí ni con agua caliente.",
  "about.personal.3":
    "No salgo a la calle sin auriculares. O llevo música, o llevo un podcast o llevo un vídeo de fondo, pero siempre voy por la calle escuchando algo. Aquí se es fan de Rammstein.",
  "about.personal.4": "Y tengo al gato más guapo del mundo.",

  // ── Experiencia ──
  "experience.basquet-amposta.role": "Entrenador",
  "experience.basquet-amposta.description":
    "Entrené a un equipo de formación del Club Bàsquet Amposta. Además de ayudarles a desarrollar sus habilidades técnicas, teníamos la filosofía de cuidar la parte humana. Si un niño o niña no tenía un buen día, si alguien trata mal a un compañero, si detectábamos cualquier tipo de comportamiento que no fuera el adecuado, siempre estábamos ahí.",
  "experience.ajuntament.role": "Técnico informático",
  "experience.ajuntament.description":
    "Mi tarea principal fue el mantenimiento y mejora de la web de l'Ajuntament y la publicación de sus contenidos. La web no era usable en móviles, así que la adapté para que fuera responsive. Además, fui añadiendo funcionalidades y secciones nuevas para mejorar la experiencia del usuario. Compaginaba esto con el soporte técnico al personal y, ocasionalmente, el mantenimiento de ciertos equipos.",
  "experience.burning-webs.role": "Diseñador y desarrollador web",
  "experience.burning-webs.description":
    "Junto a unos compañeros intentamos crear un estudio de diseño y desarrollo web, a nuestra manera, con un enfoque creativo y artístico para alejarnos de lo que hacían otras empresas de la zona. Creamos algunas webs para clientes reales y aunque no conseguimos asentarnos, aprendimos y nos divertimos mucho.",
  "experience.visualweb.role": "Desarrollador web en prácticas",
  "experience.visualweb.description":
    "Hice las prácticas del ciclo de grado superior en VisualWeb. Ahí creamos un WordPress para un cliente del sector turístico, llenamos de contenido un mapa interactivo y desarrollamos varios componentes a medida con CSS para darle el estilo que quería el cliente.",

  // ── Estudios ──
  "studies.ciberseguridad.title": "Ciberseguridad",
  "studies.ciberseguridad.name":
    "Curso de Especialización en Ciberseguridad en Entornos de las Tecnologías de la Información",
  "studies.ciberseguridad.description":
    "Aprendí un montón de conceptos y herramientas de varios ámbitos de la ciberseguridad, pero en lo que más me centré fue la parte relacionada con la web. Aprender técnicas para vulnerar aplicaciones web también enseña a proteger las tuyas.",
  "studies.desarrollo-web.title": "Desarrollo web",
  "studies.desarrollo-web.name":
    "Grado superior en desarrollo de aplicaciones web",
  "studies.desarrollo-web.description":
    "Aquí empecé a aprender los fundamentos del desarrollo web y de informática más allá del uso cotidiano. Primer contacto con lenguajes, con Linux, con el diseño de interfaces y muchas cosas más. No te vuelves un experto en nada, pero consigues los cimientos para seguir aprendiendo.",
  "studies.bachillerato.title": "Bachillerato",
  "studies.bachillerato.name": "Bachillerato científico tecnológico",
  "studies.bachillerato.description":
    "El bachillerato me parece una etapa recomendable. Aún con sus lagunas, aprendes muchas cosas de cultura general, razonas y resuelves ciertos problemas de física y tecnología, sigues sumando horas de idiomas, profundizas en la filosofía, etcétera.",
  "studies.autodidacta.title": "Autodidacta",
  "studies.autodidacta.name": "Aprendizaje continuo fuera del aula",
  "studies.autodidacta.description":
    "Es como más se aprende, moviendo las manos. Practicando, resolviendo problemas, buscando soluciones... Y ahora, con la Inteligencia Artificial, resolver dudas y entender conceptos es muchísimo más fácil. Y con los agentes puedes probar y experimentar muy rápido con cosas que antes llevaban mucho tiempo.",
} as const;

export type ContentKey = keyof typeof es;

export const ca: Partial<Record<ContentKey, string>> = {
  // Descripciones de proyectos
  "project.stablediffusioncppui.description":
    "Aplicació d'escriptori per generar imatges amb StableDiffusionCpp. Admet generació des de text, image2image, inpainting amb màscara i escalat. Permet desar models, paràmetres i prompts per reutilitzar-los amb un clic, i millorar els prompts amb l'API de Gemini.",
  "project.naturalffmpeg.description":
    "Programa d'escriptori per fer servir FFmpeg amb llenguatge natural gràcies a l'API de Gemini. Permet afegir fitxers i vídeos, escriure un prompt i generar la comanda corresponent. Inclou presets, historial de comandes desades i un sistema RAG que injecta documentació de FFmpeg dins del prompt.",
  "project.xssjuego.description":
    "Joc per aprendre sobre vulnerabilitats XSS. Se't presenten set escenaris amb vulnerabilitats XSS, cada vegada més difícils, i has d'explotar aquestes vulnerabilitats per avançar al nivell següent. Els exercicis són variats i compten amb tres pistes per ajudar-te a resoldre'ls.",
  "project.randokemon.description":
    "Joc de combats de Pokémon on els combatents i els seus atacs es generen de manera aleatòria. Combats ràpids 1v1: quan un Pokémon s'afebleix se'n generen dos més i segueixes jugant. Dades i sprites obtinguts amb la PokéAPI, música generada per Suno.",
  "project.lowvram.description":
    "Pàgina web per mostrar què es pot fer i què no amb models d'intel·ligència artificial de pesos oberts en una targeta gràfica amb 8 GB de VRAM. Es mostra l'ús de LLM, models de difusió, models d'àudio, models de vídeo, models d'embeddings i més.",
  "project.meowmory.description":
    "Joc de memòria amb fotos del meu gat. Es mostren diverses fotos del meu gat boca avall i has de fer coincidir les parelles. Compta amb tres nivells, cada vegada més difícils, i un sistema de puntuació perquè puguis competir amb tu mateix.",
  "project.mdvquotes.description":
    "Col·lecció de frases del pòdcast Mínimo de Veterano. Pots filtrar per participant o cercar text a les frases. També pots generar imatges amb les frases per compartir-les a les xarxes socials, tant en format vertical com horitzontal.",
  "project.whisperweb.description":
    "Aplicació web per transcriure àudio a text utilitzant els models 'Tiny', 'Base' i 'Small' de Whisper. Admet diversos idiomes. Tot funciona al navegador, no s'envia cap dada a servidors externs.",
  "project.pixelodia.description":
    "Joc d'endevinar cançons escoltant només un petit fragment de la cançó. En encertar, despixeles la imatge de la cançó i passes a la següent. Pots veure les teves estadístiques per saber quantes has encertat i en quin intent. Música i imatges obtingudes de l'API d'iTunes.",
  "project.imodify.description":
    "Aplicació de línia de comandes per processar imatges. Permet redimensionar, retallar, girar, canviar el format, la qualitat i aplicar filtres a les imatges. També permet esborrar el fons de les imatges utilitzant intel·ligència artificial. Tot funciona al teu dispositiu.",
  "project.humblescreenrecorder.description":
    "Aplicació de gravació de pantalla per crear vídeos del que es mostra a la pantalla. Permet gravar una pestanya del navegador, una aplicació o l'escriptori complet. Permet retallar el vídeo abans de descarregar-lo.",
  "project.newqr.description":
    "Aplicació de línia de comandes per generar codis QR. Permet generar codis QR de text, URL, vCard, Wi-Fi i més. Pots desar-lo com a imatge PNG o SVG.",
  "project.cryptopassword.description":
    "Generador de contrasenyes segures. Permet crear contrasenyes criptogràficament segures utilitzant l'API de Crypto del navegador. Pots personalitzar la longitud, incloure caràcters especials, números i lletres majúscules i minúscules.",
  "project.guessthearena.description":
    "Petit joc de tipus quiz on has d'endevinar en quin pavelló juga cada equip de la NBA. Se't mostren diverses opcions i has de triar la correcta. Al final se't mostra la teva puntuació i pots compartir el resultat a les xarxes socials.",
  "project.recetas.description":
    "Web on guardo les meves receptes de cuina. Pots filtrar per categories o cercar per text. Les receptes, escrites en Markdown, es mostren en una pàgina individual amb els ingredients, els passos a seguir i consells. S'inclou un gràfic de macros per a cada recepta.",
  "project.jueguitos.description":
    "Recopilació dels meus jocs de Steam. Es mostren els 20 jocs més jugats i els jocs que he completat.",
  "project.nothingweather.description":
    "Aplicació del temps amb el llenguatge de disseny de Nothing. Utilitza la font NDot i una 'display matrix' per mostrar la icona del temps.",
  "project.translatorapi.description":
    "Adaptació de Google Translate fent servir la Translator API de Chrome. Permet traduir text entre diversos idiomes utilitzant la intel·ligència artificial que inclou Chrome.",
  "project.pdfunite.description":
    "Aplicació de línia de comandes per unir diversos fitxers PDF en un de sol. Permet unir fitxers PDF de manera ràpida i senzilla des de la terminal sense dependre de serveis de tercers.",
  "project.hashtool.description":
    "Eina d'escriptori per comparar i calcular hashes de fitxers. Permet calcular els hashes d'una cadena de text o d'un fitxer.",
  "project.minimofm.description":
    "Reproductor del pòdcast Mínimo de Veterano per escoltar tots els episodis, inclosos els que no estan a plataformes com Spotify. Permet escoltar els episodis, fer un seguiment dels que has escoltat i desar els teus favorits.",
  "project.machiverse.description":
    "Galeria d'imatges generades amb FaceFusion, incloent la cara de Javier Machicado en personatges famosos i grans celebritats de la història.",
  "project.gatoleria.description":
    "Galeria molt simple de fotos del meu gat. Cinquanta-dues fotos del meu gat en diferents posicions i situacions.",

  // Blurbs de herramientas
  "tool.windows.blurb": "Sistema per jugar i per a les tasques del dia a dia.",
  "tool.linux.blurb":
    "Sistema lliure per desenvolupar, auditar i trastejar sense límits.",
  "tool.wsl2.blurb":
    "Windows Subsystem for Linux, per tenir Linux dins de Windows.",
  "tool.android.blurb":
    "Sistema mòbil del dia a dia, amb Termux per si fa falta.",
  "tool.kali.blurb": "Distro amb tot l'arsenal d'auditoria preinstal·lat.",
  "tool.vscode.blurb":
    "L'editor que faig servir per a tot, amb una extensió per a gairebé cada llenguatge.",
  "tool.vivaldi.blurb":
    "Navegador europeu amb AdBlock i mode fosc integrats.",
  "tool.firefox.blurb":
    "Navegador de codi obert amb una gran quantitat d'extensions.",
  "tool.antigravity-ide.blurb":
    "IDE amb IA integrada per programar acompanyat.",
  "tool.pinokio.blurb": "Instal·lador d'un clic per a apps d'IA en local.",
  "tool.opencode.blurb": "Agent de codi a la terminal que programa amb tu.",
  "tool.pi.blurb": "Agent minimalista i personalitzable a la terminal.",
  "tool.facefusion.blurb": "Substitueix cares en fotos i vídeos fent servir IA.",
  "tool.nodejs.blurb":
    "Runtime de JavaScript per a scripts, servidors i automatitzacions.",
  "tool.voicebox.blurb": "Clonació i generació de veu amb IA.",
  "tool.git.blurb":
    "Control de versions i base dels meus fluxos de treball amb hooks i CI.",
  "tool.whisper.blurb": "Transcripció de veu a text que funciona en local.",
  "tool.llamacpp.blurb": "LLMs en local, sense núvol ni límits.",
  "tool.stablediffusioncpp.blurb":
    "Generació d'imatge amb IA en local, lleugera i ràpida.",
  "tool.comfyui.blurb":
    "Fluxos visuals per nodes per generar imatges amb IA.",
  "tool.ollama.blurb": "Models en local de manera gràfica i senzilla.",
  "tool.zed.blurb": "Editor ràpid i minimalista, zero distraccions.",
  "tool.obsidian.blurb": "Segon cervell: notes Markdown enllaçades entre si.",
  "tool.docker.blurb":
    "Contenidors que es munten igual a la teva màquina i al servidor.",
  "tool.tokscale.blurb": "Monitor del consum de tokens dels teus models.",
  "tool.windows-terminal.blurb":
    "La consola de Windows amb pestanyes, panells i acceleració per GPU.",
  "tool.nmap.blurb":
    "Escàner de ports per veure quins serveis exposa cada màquina.",
  "tool.hashcat.blurb": "Cracking de hashes a la velocitat de la GPU.",
  "tool.hydra.blurb":
    "Força bruta contra inicis de sessió de serveis de xarxa.",
  "tool.john.blurb": "Desxifrador de contrasenyes per força bruta.",
  "tool.sqlmap.blurb":
    "Detecta i explota injeccions SQL de manera automàtica.",
  "tool.wfuzz.blurb": "Fuzzer web flexible per a contingut i paràmetres.",
  "tool.ffuf.blurb": "Fuzzing web rapidíssim per a rutes i subdominis.",
  "tool.gobuster.blurb":
    "Enumerador de directoris, fitxers i subdominis per diccionari.",
  "tool.subfinder.blurb": "Enumeració passiva de subdominis.",
  "tool.metasploit-framework.blurb":
    "Framework d'explotació amb milers de mòduls.",
  "tool.dalfox.blurb": "Com SQLMap però per a XSS: detecta i explota.",
  "tool.raspbian.blurb":
    "Equip domèstic que faig servir de servidor, laboratori o el que toqui.",
  "tool.apktool.blurb": "Descompila i torna a empaquetar apps d'Android.",
  "tool.wireguard.blurb":
    "VPN lleugera que no es talla en canviar de xarxa.",
  "tool.wafw00f.blurb": "Detecta quin firewall protegeix cada web.",
  "tool.wpscan.blurb": "Auditoria de WordPress: temes, plugins i usuaris.",
  "tool.whatweb.blurb": "Empremta digital de webs: què hi ha darrere de cada lloc.",
  "tool.netcat.blurb": "La navalla suïssa del TCP: connexions i transferències.",
  "tool.seclists.blurb": "La col·lecció de wordlists per a la resta.",
  "tool.airgeddon.blurb":
    "Auditoria de xarxes Wi-Fi: captura de tràfic, cracking i evil twin.",
  "tool.humble.blurb":
    "Inspecciona les capçaleres HTTP d'un lloc i et diu què delaten.",
  "tool.katana.blurb": "Crawler ràpid per mapejar la superfície web.",
  "tool.orca.blurb":
    "Orquestrador d'agents de codi en paral·lel, cadascun al seu worktree de git.",
  "tool.t3code.blurb":
    "Interfície unificada per controlar els teus agents de codi.",

  // Descripciones de los dibujos CSS
  "draw.pokeballs.description": "Les quatre Pokéballs de tota la vida.",
  "draw.gamecube.description":
    "La consola completa, amb els seus ports i ranures de memòria.",
  "draw.switch.description":
    "Els dos joycons i la pantalla, amb lluentors i reflexos.",
  "draw.pikachu.description": "Pikachu dibuixat píxel a píxel.",
  "draw.nothing-phone-3.description":
    "El trio de càmeres i la 'dot-matrix' de la part posterior del Nothing Phone (3).",

  // Sobre mí
  "about.tech.1":
    "Vaig començar a trastejar amb telèfons Android per gust i per curiositat. M'agradava veure que podia ampliar les capacitats del meu telèfon amb mods, kernels i custom ROMs. Després d'espatllar i arreglar el mòbil incontables vegades, fins i tot vaig arribar a crear la meva pròpia ROM per al Galaxy S3 a partir d'una base cuinada per la comunitat. Vaig modificar les aplicacions del sistema per donar-les un estil propi, vaig crear les meves pròpies icones, vaig injectar mods a l'aplicació d'ajusts per ampliar les funcionalitats del mòbil i, al final, el meu telèfon tenia un aspecte i unes característiques úniques.",
  "about.tech.2":
    "Durant aquella època també vaig començar a crear tutorials i a donar ajuda en coneguts fòrums de l'època. Vaig ajudar molta gent a no ensopegar amb les mateixes pedres que jo. Encara que no tothom era amable ni agraït, em resultava molt gratificant ajudar la gent i veure-la contenta amb el resultat aconseguit.",
  "about.tech.3":
    "Durant el periple per la 'scene' d'Android vaig començar a estudiar desenvolupament web. L'aula em va donar la base, però el que de veritat em va fer aprendre va ser la pràctica i investigar pel meu compte, com a tothom.",
  "about.tech.4":
    "Actualment, amb els agents d'intel·ligència artificial, el codi s'ha democratitzat: qualsevol persona amb ganes i curiositat pot crear una web o una petita aplicació que funcioni. I encara que em sembla meravellós, una persona amb coneixements té més facilitat per guiar l'agent pel camí correcte, té un vocabulari més precís per descriure el que vol i sap posar-li límits a l'IA perquè no faci coses que no volem. I el més important: si s'acaben els tokens o el model no és capaç de fer una tasca, amb els coneixements necessaris un mateix pot continuar sense quedar-se bloquejat.",
  "about.personal.1":
    "Jugo a bàsquet des dels dotze anys. Un amic d'escola em va enganyar perquè hi anés a jugar i vaig acabar enganxat. No només pel plaer de fer entrar la pilota a la cistella, sinó per tota la gent que he conegut, els moments, les rialles, les experiències i tot plegat. Si tornés a ser nen, tornaria a triar el bàsquet, encara que els meus genolls no comparteixen aquesta opinió.",
  "about.personal.2":
    "També jugo a videojocs des que tinc memòria. Un bon dia una Super Nintendo va aparèixer a casa meva i em va fascinar el fet de poder jugar amb un personatge que era a la pantalla. Diverses consoles i molts jocs han passat per les meves mans des de llavors, fins que fa anys vaig descobrir les bondats de jugar al PC i a Steam i, tret d'una hecatombe, no em treuen d'aquí ni amb aigua calenta.",
  "about.personal.3":
    "No surto al carrer sense auriculars. O porto música, o porto un pòdcast o porto un vídeo de fons, però sempre vaig pel carrer escoltant alguna cosa. Aquí tothom és fan de Rammstein.",
  "about.personal.4": "I tinc el gat més guapo del món.",

  // Experiencia
  "experience.basquet-amposta.role": "Entrenador",
  "experience.basquet-amposta.description":
    "Vaig entrenar un equip de formació del Club Bàsquet Amposta. A més d'ajudar-los a desenvolupar les seves habilitats tècniques, teníem la filosofia de cuidar la part humana. Si un nen o una nena no tenia un bon dia, si algú tractava malament un company, si detectàvem qualsevol tipus de comportament que no fos l'adequat, sempre hi érem.",
  "experience.ajuntament.role": "Tècnic informàtic",
  "experience.ajuntament.description":
    "La meva tasca principal va ser el manteniment i la millora de la web de l'Ajuntament i la publicació dels seus continguts. La web no era usable en mòbils, així que la vaig adaptar perquè fos responsive. A més, vaig anar afegint funcionalitats i seccions noves per millorar l'experiència de l'usuari. Compaginava això amb el suport tècnic al personal i, ocasionalment, el manteniment de certs equips.",
  "experience.burning-webs.role": "Dissenyador i desenvolupador web",
  "experience.burning-webs.description":
    "Amb uns companys vam intentar crear un estudi de disseny i desenvolupament web, a la nostra manera, amb un enfocament creatiu i artístic per allunyar-nos del que feien altres empreses de la zona. Vam crear algunes webs per a clients reals i, encara que no vam aconseguir consolidar-nos, vam aprendre i ens vam divertir molt.",
  "experience.visualweb.role": "Desenvolupador web en pràctiques",
  "experience.visualweb.description":
    "Vaig fer les pràctiques del cicle de grau superior a VisualWeb. Allà vam crear un WordPress per a un client del sector turístic, vam omplir de contingut un mapa interactiu i vam desenvolupar diversos components a mida amb CSS per donar-li l'estil que volia el client.",

  // Estudios
  "studies.ciberseguridad.title": "Ciberseguretat",
  "studies.ciberseguridad.name":
    "Curs d'Especialització en Ciberseguretat en Entorns de les Tecnologies de la Informació",
  "studies.ciberseguridad.description":
    "Vaig aprendre un munt de conceptes i eines de diversos àmbits de la ciberseguretat, però em vaig centrar més en la part relacionada amb la web. Aprendre tècniques per vulnerar aplicacions web també ensenya a protegir les teves.",
  "studies.desarrollo-web.title": "Desenvolupament web",
  "studies.desarrollo-web.name":
    "Curs de grau superior en desenvolupament d'aplicacions web",
  "studies.desarrollo-web.description":
    "Aquí vaig començar a aprendre els fonaments del desenvolupament web i de la informàtica més enllà de l'ús quotidià. Primer contacte amb llenguatges, amb Linux, amb el disseny d'interfícies i moltes coses més. No et converteixes en expert en res, però aconsegueixes els fonaments per continuar aprenent.",
  "studies.bachillerato.title": "Batxillerat",
  "studies.bachillerato.name": "Batxillerat científic i tecnològic",
  "studies.bachillerato.description":
    "El batxillerat em sembla una etapa recomanable. Amb les seves llacunes, n'aprens moltes coses de cultura general, raones i resols certs problemes de física i tecnologia, segueixes sumant hores d'idiomes, aprofundeixes en la filosofia, etcètera.",
  "studies.autodidacta.title": "Autodidacta",
  "studies.autodidacta.name": "Aprenentatge continu fora de l'aula",
  "studies.autodidacta.description":
    "És com més s'aprèn, movent les mans. Practicant, resolvent problemes, cercant solucions... I ara, amb la intel·ligència artificial, resoldre dubtes i entendre conceptes és molt més fàcil. I amb els agents pots provar i experimentar molt de pressa amb coses que abans costaven molt temps.",
};

export const en: Partial<Record<ContentKey, string>> = {
  // Project descriptions
  "project.stablediffusioncppui.description":
    "Desktop app for generating images with StableDiffusionCpp. Supports text-to-image, image2image, mask inpainting and upscaling. You can save models, parameters and prompts to reuse them with one click, and improve prompts with the Gemini API.",
  "project.naturalffmpeg.description":
    "Desktop program for using FFmpeg in natural language thanks to the Gemini API. You can add files and videos, write a prompt and get the matching command. Includes presets, a history of saved commands and a RAG system that injects FFmpeg docs into the prompt.",
  "project.xssjuego.description":
    "A game for learning about XSS vulnerabilities. You get seven scenarios with XSS flaws, increasingly difficult, and you have to exploit them to move on to the next level. The exercises vary and come with three hints to help you solve them.",
  "project.randokemon.description":
    "A Pokémon battle game where the fighters and their moves are randomly generated. Quick 1v1 battles: when a Pokémon faints, two more are generated and you keep playing. Data and sprites from the PokéAPI, music generated by Suno.",
  "project.lowvram.description":
    "A website showing what you can and can't do with open-weight AI models on a graphics card with 8 GB of VRAM. Covers LLMs, diffusion models, audio models, video models, embedding models and more.",
  "project.meowmory.description":
    "A memory game with photos of my cat. Several photos of my cat are shown face down and you have to match the pairs. Three levels, each harder than the last, and a scoring system so you can compete against yourself.",
  "project.mdvquotes.description":
    "A collection of quotes from the Mínimo de Veterano podcast. You can filter by participant or search the quotes by text. You can also turn quotes into images to share on social media, in both vertical and horizontal formats.",
  "project.whisperweb.description":
    "Web app for transcribing audio to text using Whisper's 'Tiny', 'Base' and 'Small' models. Supports several languages. Everything runs in the browser; no data is sent to external servers.",
  "project.pixelodia.description":
    "A game where you guess songs from a tiny snippet. Get it right and the song's image despixels, then you move on to the next one. You can check your stats to see how many you got right and on which attempt. Music and images from the iTunes API.",
  "project.imodify.description":
    "A command-line app for processing images. You can resize, crop, rotate, change the format and quality, and apply filters. It can also remove image backgrounds using AI. Everything runs on your device.",
  "project.humblescreenrecorder.description":
    "A screen recorder for making videos of whatever is on your screen. You can record a browser tab, an application or the whole desktop. You can trim the video before downloading it.",
  "project.newqr.description":
    "A command-line app for generating QR codes. You can create QR codes for text, URLs, vCards, Wi-Fi and more, and save them as PNG or SVG images.",
  "project.cryptopassword.description":
    "A secure password generator. You can create cryptographically strong passwords using the browser's Crypto API, customize the length and include special characters, numbers, and uppercase and lowercase letters.",
  "project.guessthearena.description":
    "A small quiz game where you guess which arena each NBA team plays in. You get several options and pick the right one. At the end you see your score and can share the result on social media.",
  "project.recetas.description":
    "A site where I keep my cooking recipes. You can filter by category or search by text. The recipes, written in Markdown, show up on their own page with ingredients, steps and tips. Each recipe includes a macros chart.",
  "project.jueguitos.description":
    "A collection of my Steam games. Shows the 20 most played games and the ones I've completed.",
  "project.nothingweather.description":
    "A weather app with Nothing's design language. Uses the NDot font and a 'display matrix' to display the weather icon.",
  "project.translatorapi.description":
    "An adaptation of Google Translate built on Chrome's Translator API. You can translate text between languages using the AI that ships with Chrome.",
  "project.pdfunite.description":
    "A command-line app that merges several PDF files into one. You can combine PDFs quickly and easily from the terminal, with no third-party services involved.",
  "project.hashtool.description":
    "A desktop tool for comparing and computing file hashes. You can compute the hash of a text string or a file.",
  "project.minimofm.description":
    "A player for the Mínimo de Veterano podcast so you can listen to every episode, including the ones missing from platforms like Spotify. You can listen to episodes, track what you've heard and save your favorites.",
  "project.machiverse.description":
    "A gallery of images generated with FaceFusion, putting Javier Machicado's face on famous characters and history's greatest celebrities.",
  "project.gatoleria.description":
    "A very simple gallery of photos of my cat. Fifty-two photos of my cat in different poses and situations.",

  // Tool blurbs
  "tool.windows.blurb": "OS for gaming and everyday tasks.",
  "tool.linux.blurb": "Free OS for developing, auditing and tinkering without limits.",
  "tool.wsl2.blurb": "Windows Subsystem for Linux: Linux inside Windows.",
  "tool.android.blurb": "Everyday mobile OS, with Termux around just in case.",
  "tool.kali.blurb": "A distro with the whole auditing arsenal preinstalled.",
  "tool.vscode.blurb":
    "The editor I use for everything, with an extension for almost every language.",
  "tool.vivaldi.blurb": "European browser with AdBlock and dark mode built in.",
  "tool.firefox.blurb": "Open-source browser with tons of extensions.",
  "tool.antigravity-ide.blurb":
    "An IDE with built-in AI so you never code alone.",
  "tool.pinokio.blurb": "One-click installer for local AI apps.",
  "tool.opencode.blurb": "A terminal coding agent that programs with you.",
  "tool.pi.blurb": "A minimal, customizable terminal agent.",
  "tool.facefusion.blurb": "Swaps faces in photos and videos using AI.",
  "tool.nodejs.blurb": "A JavaScript runtime for scripts, servers and automation.",
  "tool.voicebox.blurb": "Voice cloning and generation with AI.",
  "tool.git.blurb": "Version control and the base of my hooks-and-CI workflows.",
  "tool.whisper.blurb": "Speech-to-text transcription running locally.",
  "tool.llamacpp.blurb": "Local LLMs, no cloud, no limits.",
  "tool.stablediffusioncpp.blurb":
    "Lightweight, fast local AI image generation.",
  "tool.comfyui.blurb": "Node-based visual pipelines for AI image generation.",
  "tool.ollama.blurb": "Local models, the easy graphical way.",
  "tool.zed.blurb": "A fast, minimalist editor with zero distractions.",
  "tool.obsidian.blurb": "A second brain: Markdown notes linked to each other.",
  "tool.docker.blurb":
    "Containers that run the same on your machine and on the server.",
  "tool.tokscale.blurb": "A monitor for your models' token usage.",
  "tool.windows-terminal.blurb":
    "Windows' console with tabs, panes and GPU acceleration.",
  "tool.nmap.blurb": "A port scanner to see what services each machine exposes.",
  "tool.hashcat.blurb": "Hash cracking at GPU speed.",
  "tool.hydra.blurb": "Brute force against network service logins.",
  "tool.john.blurb": "Password cracking by brute force.",
  "tool.sqlmap.blurb": "Detects and exploits SQL injections automatically.",
  "tool.wfuzz.blurb": "A flexible web fuzzer for content and parameters.",
  "tool.ffuf.blurb": "Blazing fast web fuzzing for paths and subdomains.",
  "tool.gobuster.blurb":
    "Dictionary-based enumerator for directories, files and subdomains.",
  "tool.subfinder.blurb": "Passive subdomain enumeration.",
  "tool.metasploit-framework.blurb":
    "An exploitation framework with thousands of modules.",
  "tool.dalfox.blurb": "Like SQLMap, but for XSS: detects and exploits.",
  "tool.raspbian.blurb":
    "A home machine I use as a server, a lab, or whatever the day needs.",
  "tool.apktool.blurb": "Decompiles and repackages Android apps.",
  "tool.wireguard.blurb":
    "A lightweight VPN that doesn't drop when you switch networks.",
  "tool.wafw00f.blurb": "Detects which firewall protects each site.",
  "tool.wpscan.blurb": "WordPress auditing: themes, plugins and users.",
  "tool.whatweb.blurb": "A fingerprint for websites: what's behind each one.",
  "tool.netcat.blurb": "The Swiss army knife of TCP: connections and transfers.",
  "tool.seclists.blurb": "The wordlist collection for everything else.",
  "tool.airgeddon.blurb":
    "Wi-Fi auditing: traffic capture, cracking and evil twin.",
  "tool.humble.blurb":
    "Inspects a site's HTTP headers and tells you what they give away.",
  "tool.katana.blurb": "A fast crawler for mapping a site's surface.",
  "tool.orca.blurb":
    "Orchestrates coding agents in parallel, each in its own git worktree.",
  "tool.t3code.blurb": "A unified interface for your coding agents.",

  // CSS drawing descriptions
  "draw.pokeballs.description": "The four classic Pokéballs.",
  "draw.gamecube.description":
    "The full console, with its ports and memory card slots.",
  "draw.switch.description":
    "Both joycons and the screen, with highlights and reflections.",
  "draw.pikachu.description": "Pikachu drawn pixel by pixel.",
  "draw.nothing-phone-3.description":
    "The camera trio and the 'dot-matrix' on the back of the Nothing Phone (3).",

  // About
  "about.tech.1":
    "I got into tinkering with Android phones for fun and curiosity. I liked seeing how far I could push my phone with mods, kernels and custom ROMs. After bricking and fixing my phone countless times, I even ended up building my own ROM for the Galaxy S3 on a community-cooked base. I reskinned the system apps, made my own icons, injected mods into the settings app to extend what the phone could do, and in the end my phone had a look and a feature set all its own.",
  "about.tech.2":
    "Back then I also started writing tutorials and helping out on the well-known forums of the era. I kept plenty of people from tripping over the same stones I did. Not everyone was kind or grateful, but helping people and seeing them happy with the result was deeply rewarding.",
  "about.tech.3":
    "Somewhere in the Android scene I started studying web development. Class gave me the foundation, but what actually taught me was the practice and digging things up on my own, like everyone else.",
  "about.tech.4":
    "These days, with AI agents, code has been democratized: anyone with curiosity and motivation can build a website or a small app that works. And as wonderful as that seems, someone with knowledge finds it easier to steer the agent down the right path, has more precise vocabulary for describing what they want, and knows where to put the guardrails so the AI doesn't do things we don't want. Most importantly, when the tokens run out or the model can't finish the job, with the right knowledge you can carry on yourself instead of getting stuck.",
  "about.personal.1":
    "I've played basketball since I was twelve. A school friend tricked me into going to play and I got hooked, not just for the pleasure of putting the ball through the hoop, but for everyone I've met, the moments, the laughs, the experiences and all that good stuff. If I were a kid again I'd pick basketball all over again, though my knees don't share that opinion.",
  "about.personal.2":
    "I've been playing video games for as long as I can remember. One fine day a Super Nintendo showed up at home and I was fascinated by the idea of controlling a little guy on the screen. Plenty of consoles and games have passed through my hands since, until I discovered the joys of PC gaming and Steam a few years ago. Short of an apocalypse, nothing is prying me away from it.",
  "about.personal.3":
    "I never leave the house without headphones. Music, a podcast or a video in the background: I'm always walking down the street listening to something. Around here, you're a Rammstein fan.",
  "about.personal.4": "And I have the handsomest cat in the world.",

  // Experience
  "experience.basquet-amposta.role": "Coach",
  "experience.basquet-amposta.description":
    "I coached a youth team at Club Bàsquet Amposta. Beyond helping them develop their technical skills, we had a philosophy of looking after the human side. If a kid was having a bad day, if someone treated a teammate badly, if we spotted anything off, we were always there.",
  "experience.ajuntament.role": "IT technician",
  "experience.ajuntament.description":
    "My main job was maintaining and improving the Amposta town council website and publishing its content. The site didn't work on phones, so I made it responsive. On top of that I kept adding features and new sections to improve the user experience. Alongside this I provided technical support to staff and, occasionally, maintained certain machines.",
  "experience.burning-webs.role": "Web designer and developer",
  "experience.burning-webs.description":
    "With a couple of friends I tried to start a web design and development studio, our own way, with a creative and artistic approach that set us apart from the other shops in town. We built a few sites for real clients, and while we never managed to get established, we learned a lot and had a great time.",
  "experience.visualweb.role": "Web development intern",
  "experience.visualweb.description":
    "I did my internship for the advanced vocational qualification at VisualWeb. There we built a WordPress site for a client in the tourism sector, filled an interactive map with content and developed several custom CSS components to give it the look the client wanted.",

  // Studies
  "studies.ciberseguridad.title": "Cybersecurity",
  "studies.ciberseguridad.name":
    "Specialization Course in Cybersecurity for Information Technology Environments",
  "studies.ciberseguridad.description":
    "I learned plenty of concepts and tools across different areas of cybersecurity, but I focused mostly on the web side. Learning how to break web apps also teaches you how to protect your own.",
  "studies.desarrollo-web.title": "Web development",
  "studies.desarrollo-web.name":
    "Advanced vocational qualification in web application development",
  "studies.desarrollo-web.description":
    "This is where I started learning the fundamentals of web development and computing beyond everyday use. First contact with programming languages, Linux, interface design and a lot more. You don't become an expert in anything, but you get the foundations to keep learning.",
  "studies.bachillerato.title": "High school",
  "studies.bachillerato.name": "Science and technology track",
  "studies.bachillerato.description":
    "I'd recommend high school. Gaps and all, you pick up a lot of general knowledge, you reason your way through physics and technology problems, keep adding hours of language classes, dig into philosophy, and so on.",
  "studies.autodidacta.title": "Self-taught",
  "studies.autodidacta.name": "Continuous learning outside the classroom",
  "studies.autodidacta.description":
    "That's how you learn the most: by getting your hands dirty. Practicing, solving problems, hunting for answers... And now, with AI, clearing up doubts and understanding concepts is so much easier. With agents you can try things out really fast, stuff that used to take forever.",
};

const DICTS: Record<Locale, Partial<Record<ContentKey, string>>> = { es, ca, en };

const warned = new Set<string>();

/**
 * Texto de contenido en el idioma pedido, con fallback al español (nunca
 * vacío) y un aviso por clave cuando cae, que es lo que delata lo que falta
 * por traducir.
 *
 * Es el gemelo de `t()` en `dict.ts`, con la diferencia de que el contenido
 * no lleva parámetros: los placeholders aquí no tienen sentido.
 */
export function tContent(locale: Locale, key: ContentKey): string {
  const value = DICTS[locale]?.[key];
  if (value !== undefined) return value;

  if (locale !== DEFAULT_LOCALE) {
    const token = `${locale}:${key}`;
    if (!warned.has(token)) {
      warned.add(token);
      console.warn(
        `[i18n] "${key}" no existe en "${locale}"; cae al español.`,
      );
    }
  }

  return es[key] ?? key;
}

/**
 * `lang` para marcar un pasaje de contenido que todavía no tiene traducción.
 *
 * La página se declara en el idioma de la URL, así que un texto español sin
 * marcar se pronunciaría con la fonética de ese idioma. En cuanto la clave
 * exista en el idioma pedido, devuelve `undefined` y la marca desaparece
 * sola. Gemelo de `sourceLang()` de `dict.ts`.
 */
export function contentLang(
  locale: Locale,
  key: ContentKey,
): "es" | undefined {
  if (DICTS[locale]?.[key] !== undefined) return undefined;
  return sourceLang(locale);
}

/** ¿Existe el texto en la fuente en español? Para contenido opcional. */
export function hasContent(key: ContentKey): boolean {
  return key in es;
}

/** Clave de la descripción de un proyecto, a partir del slug de `image`. */
export function projectDescriptionKey(image: string): ContentKey {
  return `project.${image}.description` as ContentKey;
}

/** Clave del blurb de una herramienta, a partir de su `id`. */
export function toolBlurbKey(id: string): ContentKey {
  return `tool.${id}.blurb` as ContentKey;
}

/** Clave de la descripción de un dibujo, a partir del slug de `link`. */
export function drawDescriptionKey(link: string): ContentKey {
  return `draw.${link}.description` as ContentKey;
}
