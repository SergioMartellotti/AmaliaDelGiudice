// Contenido del sitio. Todo sale de fuentes públicas sobre Amalia (BG France, Selmer, ECpBA, su Instagram
// y su canal de YouTube); lo que falta confirmar con ella está marcado con "PROVISORIO".

// Menú superior. "seccion" son las secciones de la página que marcan ese enlace como el actual.
// Cada ítem lleva a su página ("id" es su dirección: /biografia). Contacto es el formulario del final del inicio.
export const MENU = [
  { id: 'biografia', nombre: 'Biografía', a: '/biografia' },
  { id: 'orquestas-y-ensambles', nombre: 'Orquestas y ensambles', a: '/orquestas-y-ensambles' },
  { id: 'discos', nombre: 'Discos', a: '/discos' },
  { id: 'videos', nombre: 'Videos', a: '/videos' },
  { id: 'clases', nombre: 'Clases', a: '/clases' },
  { id: 'marcas', nombre: 'Marcas', a: '/marcas' },
  { id: 'equipamiento', nombre: 'Equipamiento', a: '/equipamiento' },
  { id: 'contacto', nombre: 'Contacto', a: '/#contacto' },
];

export const REDES = [
  { nombre: 'Instagram', url: 'https://www.instagram.com/amaliadelgiudice.profesional/' },
  { nombre: 'YouTube', url: 'https://www.youtube.com/user/clarinetrix' },
  { nombre: 'Facebook', url: 'https://www.facebook.com/amaliadelgiudice2014' },
];

export const YOUTUBE = REDES[1].url;

// PROVISORIO: dirección de prueba hasta tener el correo real de Amalia.
export const CORREO = 'hola@amaliadelgiudice.example';

export const ENSAMBLES = [
  { nombre: 'Orquesta Estable del Teatro Argentino de La Plata', rol: 'Solista adjunta de clarinete', cuando: 'Actualmente' },
  // PROVISORIO: BG France habla de «25 años» en la Banda Sinfónica.
  { nombre: 'Banda Sinfónica de la Ciudad de Buenos Aires', rol: 'Solista de clarinete', cuando: '1992 a 2016' },
  { nombre: 'Torre7 Ensamble', rol: 'Quinteto de cañas', cuando: 'Fundadora' },
  { nombre: 'AKor Trío', rol: 'Trío de violín, clarinete y piano', cuando: 'Integrante' },
  { nombre: 'Quinteto y Ensamble de Clarinetes de Buenos Aires', rol: 'Ensambles de clarinetes', cuando: 'Fundadora y directora' },
];

// "enInicio": los cuatro discos que se muestran en el inicio (Senanes no, porque Amalia toca un solo tema).
// Las tapas van en public/img/discos/ como <foto>-320.jpg y <foto>-<ancho>.jpg.
// "escuchar" lista dónde está el disco (YouTube, Spotify…); "tema" si lleva a un solo tema y no al disco entero.
// "tipo: 'Single'" lo marca como single y lo saltea como «Último disco» en la portada.
// PROVISORIO: los discos sin tapa muestran una tapa tipográfica con los colores de "fondo" y "tinta".
export const DISCOS = [
  {
    titulo: '¡UFF!',
    enInicio: true,
    anio: '2023',
    con: 'Torre7 Ensamble',
    tapa: { foto: 'uff', ancho: 640 },
    escuchar: [{ donde: 'YouTube', url: 'https://www.youtube.com/watch?v=lGZ6kN9Bbsk&list=OLAK5uy_nKiEEUkg9fuXZ5tDFhNq9NXjx4xWiAuvs' }],
  },
  {
    titulo: 'Tango Ballet',
    enInicio: true,
    tipo: 'Single',
    anio: '2024',
    con: 'Torre7 Ensamble',
    tapa: { foto: 'tango-ballet', ancho: 640 },
    escuchar: [{ donde: 'YouTube', url: 'https://www.youtube.com/watch?v=taRyP7XiIfM&list=OLAK5uy_l440NoIlc01KLoSCx-vJDr5MNqypVAGm0' }],
  },
  {
    titulo: 'Senanes Vientos. Antología sonora, Vol. II',
    anio: '2023',
    con: 'Obras de Gabriel Senanes. Amalia toca Fugazzetango, para clarinete solo',
    tapa: { foto: 'senanes-vientos', ancho: 500 },
    escuchar: [{ donde: 'YouTube', tema: 'Fugazzetango', url: 'https://www.youtube.com/watch?v=PW_nVCmJPN4&list=OLAK5uy_n0s8q6usAWJfdTK7No8f0YFX4DF5wZYBE' }],
  },
  {
    titulo: '5 esquinas porteñas y otras músicas con clarinete',
    enInicio: true,
    anio: '2017',
    con: 'Con Fernando Lerman y el Quinteto de Clarinetes de Buenos Aires',
    tapa: { foto: 'cinco-esquinas', ancho: 500 },
    escuchar: [{ donde: 'YouTube', url: 'https://www.youtube.com/watch?v=83-qUcYProE&list=OLAK5uy_lTPVPzgTKxSz6Uxdf9LRI_DGyqw_aIgwk' }],
  },
  {
    titulo: 'Premios Municipales (y algo más)',
    anio: '2009',
    con: 'Trío Sine Nomine',
    tapa: { foto: 'premios-municipales', ancho: 640 },
    escuchar: [{ donde: 'YouTube', url: 'https://www.youtube.com/watch?v=bGuLj7sNZHg&list=OLAK5uy_nLM2XJnlMabGeDNJW_8sFIFV7KbpfjH00' }],
  },
  // Los dos discos de Argos: el CD 1 (Radio Clásica, © 1998 según su contratapa) y el CD 2 (Colección Revista Clásica, según flautistico.com).
  // PROVISORIO: el año del CD 2; las fuentes de la biografía dicen «1997 y 2000» para los dos.
  {
    titulo: 'Quinteto de Vientos Argos',
    enInicio: true,
    anio: '2000',
    con: 'Ligeti, Gandini, Françaix, Ibert y Arnold. Colección Revista Clásica',
    tapa: { foto: 'argos-revista-clasica', ancho: 640 },
    // en YouTube está solo un tema del disco
    escuchar: [{ donde: 'YouTube', tema: 'Ligeti', url: 'https://www.youtube.com/watch?v=Qte22QXy6zQ' }],
  },
  {
    titulo: 'Quinteto de Vientos Argos',
    anio: '1998',
    con: 'Hindemith, Bozza, Piazzolla y Villa-Lobos. CD Radio Clásica',
    tapa: { foto: 'argos-radio-clasica', ancho: 640 },
    // en YouTube está solo un tema del disco
    escuchar: [{ donde: 'YouTube', tema: 'Villa-Lobos', url: 'https://www.youtube.com/watch?v=CJMjnJF9fTQ' }],
  },
];

// Videos de su canal de YouTube (youtube.com/user/clarinetrix).
export const VIDEOS = [
  { id: 'GWpFm9QK_Gc', titulo: 'Gabriel Senanes, Huellas en el aire (estreno mundial)', con: 'Orquesta de Cámara Municipal de Asunción', duracion: '19:13' },
  { id: '6cbLntcnNfM', titulo: 'Fernando Lerman, Gardeliana y otras obras', con: 'Quinteto de cuerdas de Clariperú', duracion: '15:01' },
  { id: 'GArrtUhg93k', titulo: 'Astor Piazzolla, Tango Ballet', con: 'Torre7 Ensamble', duracion: '14:08' },
  { id: 'CJMjnJF9fTQ', titulo: 'Heitor Villa-Lobos, Quinteto en forma de Choros', duracion: '10:06' },
];

export const ESTRENOS = [
  {
    obra: 'Huellas en el aire',
    autor: 'Gabriel Senanes',
    nota: 'Concierto para clarinete y orquesta. Estreno mundial en el X Festival de Asunción.',
  },
  {
    obra: 'Cinco esquinas porteñas',
    autor: 'Fernando Lerman',
    nota: 'Para clarinete y banda. Estreno mundial con la Banda Metropolitana de Quito.',
  },
];

export const SOLISTA_CON = [
  'Orquesta Sinfónica de Corrientes',
  'Orquesta Estable de Tucumán',
  'Orquesta Filarmónica de Río Negro',
  'Orquesta Sinfónica de Santa Fe',
  'Orquesta Sinfónica de Mar del Plata',
  'Orquesta de Cámara de la Universidad Católica de Valparaíso',
  'Orquesta de Cámara Ciudad de Asunción',
];

export const CLASES = [
  { nombre: 'Clases particulares', texto: 'Para estudiantes de clarinete de todos los niveles. Días y modalidad por consulta.' },
  { nombre: 'Masterclasses', texto: 'En congresos y festivales de Argentina, Brasil, Chile, Perú, Ecuador, Bolivia, México e Italia.' },
  { nombre: 'Proyecto VIVO', texto: 'El ensamble de clarinetes que creó y dirige.' },
  {
    nombre: 'Orquestas infantiles y juveniles',
    texto: 'Docente del programa de la Ciudad de Buenos Aires y capacitadora en siete giras de la Orquesta Nacional Juvenil del Bicentenario.',
  },
];

// "logo": el archivo en public/img/marcas/, tomado de la web oficial de cada marca y pasado al color de la tinta.
export const MARCAS = [
  {
    marca: 'Henri Selmer Paris',
    logo: { archivo: 'selmer.svg', ancho: 97, alto: 70 },
    rol: 'Artista Selmer',
    enlace: 'https://www.selmer.fr/en-int/blogs/artistes/amalia-del-giudice',
    texto: 'Forma parte del grupo de artistas de la casa francesa de instrumentos de viento.',
  },
  {
    marca: 'BG France',
    logo: { archivo: 'bg.svg', ancho: 114, alto: 114 },
    rol: 'Artista BG',
    enlace: 'https://bgfrance.com/es/blog/amalia-del-giudice-n92',
    cita: 'Hace treinta años que uso las abrazaderas BG.',
    texto: 'Toca con las abrazaderas Tradition de oro 24 y Dúo de oro rosa.',
  },
  {
    marca: 'D’Addario Woodwinds',
    logo: { archivo: 'daddario.svg', ancho: 438, alto: 88 },
    rol: 'Especialista de producto para América Latina',
    texto: 'Fue maestra de la Academia D’Addario en 2021 y 2022.',
  },
];

// las fotos de public/img/productos/, con la base del sitio (en GitHub Pages es /AmaliaDelGiudice/)
const producto = (archivo) => `${import.meta.env.BASE_URL}img/productos/${archivo}`;

// Productos de D'Addario Woodwinds para clarinete en si bemol, según daddario.com
// (colecciones clarinet-reeds y bb-clarinet-mouthpieces). Las fotos son las oficiales de daddario.com.
// PROVISORIO: confirmar con Amalia cuáles vende, en qué cajas y a qué precio.
export const CANAS = [
  {
    nombre: 'Reserve Classic',
    foto: producto('reserve-classic.webp'),
    tipo: 'Caña natural',
    texto: 'Vamp largo para tener más color y volumen, esquinas cuadradas para una respuesta fácil y una punta más gruesa que da apoyo.',
    medidas: 'Durezas 2 a 4½, con 3½+ y 4+',
  },
  {
    nombre: 'Reserve',
    foto: producto('reserve.webp'),
    tipo: 'Caña natural',
    texto: 'Vamp corto para un sonido parejo en todos los registros, esquinas redondeadas para un timbre cálido y punta fina para responder rápido.',
    medidas: 'Durezas 2 a 4½, con 3½+ y 4+',
  },
  {
    nombre: 'Reserve Evolution',
    foto: producto('reserve-evolution.webp'),
    tipo: 'Caña natural',
    texto: 'El corte más grueso de la línea Reserve: sonido redondo, más proyección, articulación clara y un timbre cálido y flexible.',
    medidas: 'Durezas 2½ a 5, con 3½+',
  },
  {
    nombre: 'Royal Mitchell Lurie',
    foto: producto('mitchell-lurie.webp'),
    tipo: 'Caña natural',
    texto: 'Punta fina y corte sin limar con un lomo más firme. Un sonido cálido y refinado para estudiantes avanzados.',
    medidas: 'Durezas 1½ a 5',
  },
  {
    nombre: 'Rico',
    foto: producto('rico.webp'),
    tipo: 'Caña natural',
    texto: 'Responde enseguida y ayuda a sacar un sonido claro desde las primeras notas. La caña para quien empieza.',
    medidas: 'Durezas 1½ a 4',
  },
  {
    nombre: 'VENN',
    foto: producto('venn.webp'),
    tipo: 'Caña sintética',
    texto: 'Hecha con fibras de polímero, resina y caña natural: las ventajas de una sintética con el sonido y la respuesta de una caña.',
    medidas: 'Durezas 2 a 4, con 3½+',
  },
];

export const BOQUILLAS = [
  {
    nombre: 'Reserve',
    foto: producto('boquilla-reserve.webp'),
    tipo: 'Boquilla de ebonita',
    texto: 'Inspirada en las boquillas antiguas más buscadas de los años veinte. Fresada, no moldeada, con tolerancias muy estrictas.',
    medidas: 'Modelos X0, X5, X10, X10E, X15E y X25E',
  },
  {
    nombre: 'Reserve Evolution',
    foto: producto('boquilla-reserve-evolution.webp'),
    tipo: 'Boquilla de ebonita',
    texto: 'Sonido cálido y refinado, respuesta rápida y articulación fácil, para tocar distintos estilos. También en versión marmolada.',
    medidas: 'Modelos EV10 y EV10E',
  },
  {
    nombre: 'Graftonite',
    foto: producto('boquilla-graftonite.webp'),
    tipo: 'Boquilla de policarbonato',
    texto: 'Diseñada por Arnold Brilhart en un material resistente que facilita la emisión del sonido.',
    medidas: 'Modelos B3, B5 y C7',
  },
];

export const MOTIVOS = [
  { id: 'concierto', nombre: 'Concierto o programación' },
  { id: 'clases', nombre: 'Clases' },
  { id: 'canas', nombre: 'Cañas y boquillas' },
  { id: 'otro', nombre: 'Otro' },
];

// Fotos de Amalia tomadas de sus páginas públicas. Antes de publicar: pedirle los originales y el nombre de cada fotógrafo.
export const FOTOS_DE_AMALIA = [
  { foto: 'Retrato de la portada', fuente: 'Henri Selmer Paris', pagina: 'https://www.selmer.fr/en-int/blogs/artistes/amalia-del-giudice' },
  { foto: 'Retrato con la abrazadera BG', fuente: 'BG France', pagina: 'https://bgfrance.com/es/blog/amalia-del-giudice-n92' },
  { foto: 'En la orquesta', fuente: 'su Instagram', pagina: 'https://www.instagram.com/amaliadelgiudice.profesional/' },
  { foto: 'AKor Trío', fuente: 'afiche de un concierto del trío, sin los datos del concierto', pagina: null },
];

// Foto provisoria de Wikimedia Commons (una partitura, sin personas).
export const CREDITOS = [
  {
    foto: 'Una partitura en el atril',
    autor: 'Garry Knight',
    licencia: 'CC BY 2.0',
    licenciaUrl: 'https://creativecommons.org/licenses/by/2.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Sheet_music_on_stand_-_Regent_St_Festival_2010_(photo_by_Garry_Knight).jpg',
  },
];
