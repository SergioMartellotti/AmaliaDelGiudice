// Contenido del sitio. Todo sale de fuentes públicas sobre Amalia (BG France, Selmer, su Instagram, su canal de
// YouTube y la biografía que publica su quinteto: ecpba-clarinetes.com/amaliadelgiudice); lo que falta confirmar
// con ella está marcado con "PROVISORIO".
// En los textos, lo que va entre guiones bajos (_Huellas en el aire_) es el nombre de una obra y sale en itálica.

// Menú superior: cada ítem lleva a su página ("id" es su dirección: /biografia).
// Contacto es el formulario del final del inicio.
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

// PROVISORIO: que Amalia lea la biografía antes de publicar el sitio.
export const BIOGRAFIA = {
  // en el inicio: primero quién es hoy y después lo que hizo
  resumen:
    'Amalia Del Giudice es solista adjunta de clarinete de la Orquesta Estable del Teatro Argentino de La\u00a0Plata. Entre 1992 y 2016 fue solista de la Banda Sinfónica de la Ciudad de Buenos Aires.',
  resumenMas:
    'Primer Premio por unanimidad de la École Normale de Musique de Paris, solista con orquestas de cuatro países y fundadora de Torre7 Ensamble.',
  destacado:
    'Amalia Del Giudice es solista adjunta de clarinete de la Orquesta Estable del Teatro Argentino de La Plata.',
  capitulos: [
    {
      titulo: 'Formación',
      parrafos: [
        'Estudió clarinete con Eduardo Ihidoype, Mariano Frogioni y Luis Rossi, y en 1989 se recibió de Profesora Nacional Superior de Música en el Conservatorio Carlos López Buchardo.',
        'En 1992 ganó la beca de la Fundación Antorchas para estudiar en París con Guy Deplus, y en 1994 egresó de la École Normale de Musique con el Primer Premio por unanimidad. También estudió música de cámara en el Conservatorio de Montreuil, en la cátedra de Pascal Proust, y egresó con medalla de oro.',
        'Participó en clases magistrales de Stanley Drucker, Antonio Saiote, David Weber, Milan Turkovic y el Amadeus Quartet.',
      ],
    },
    {
      titulo: 'Orquestas',
      parrafos: [
        'Fue solista principal de la Banda Sinfónica de la Ciudad de Buenos Aires desde 1992 hasta 2016. Integró la Filarmónica de Buenos Aires, la Orquesta Estable del Teatro Colón, la Sinfónica Nacional y, en París, la Orquesta Internacional del CROUS, con la que hizo giras por Francia.',
        'Tocó como solista con orquestas de Argentina, Chile, Paraguay y Ecuador, y estrenó _Huellas en el aire_, de Gabriel Senanes, y _Cinco esquinas porteñas_, de Fernando Lerman.',
      ],
    },
    {
      titulo: 'Música de cámara',
      parrafos: [
        'Es fundadora de Torre7 Ensamble y de AKor Trío, y fundó y dirige el Quinteto y el Ensamble de Clarinetes de Buenos Aires. Formó parte del Quinteto de Vientos Argos, el Trío Sine Nomine y la Camerata Omega.',
        'En música contemporánea integró el Ensemble XXI, residente en el Centro de Experimentación del Teatro Colón, el Ensamble del CEAMC y la Compañía Oblicua.',
        'Se presentó en Brasil, Paraguay, Bolivia, Perú, Chile, Ecuador, Colombia, México, Estados Unidos, Puerto Rico, República Dominicana, Francia e Italia.',
      ],
    },
    {
      titulo: 'Docencia',
      parrafos: [
        'Trabajó en el Programa de Orquestas Infantiles y Juveniles de la Ciudad de Buenos Aires y en siete giras de la Orquesta Nacional Juvenil del Bicentenario, como capacitadora de docentes y alumnos. Creó y dirige Proyecto VIVO, un ensamble de clarinetes, y da clases particulares.',
      ],
    },
    {
      titulo: 'Marcas',
      parrafos: [
        'Es artista de Henri Selmer Paris y de BG France, y especialista de producto de D’Addario Woodwinds para América Latina.',
      ],
    },
  ],
};

// Sus dos cargos de solista, los que van grandes en la página de orquestas.
// \u00a0 es un espacio donde el renglón no se corta: «de 1992 a 2016» queda siempre junto
export const CARGOS = [
  { cuando: 'Actualmente', nombre: 'Orquesta Estable del Teatro Argentino de La Plata', rol: 'Solista adjunta de clarinete' },
  { cuando: 'De 1992 a 2016', nombre: 'Banda Sinfónica de la Ciudad de Buenos Aires', rol: 'Solista principal de clarinete' },
];

export const TAMBIEN_INTEGRO = [
  'Orquesta Filarmónica de Buenos Aires',
  'Orquesta Estable del Teatro Colón',
  'Orquesta Sinfónica Nacional',
  'Orquesta Juvenil de Radio Nacional',
  'Juventus Lyrica',
  'Buenos Aires Lírica',
  'Orquesta Internacional del CROUS, París',
];

// "discos": los que grabó con ese grupo, como se leen en el link a la discografía.
export const ENSAMBLES = [
  { nombre: 'Torre7 Ensamble', texto: 'Quinteto de cañas.', discos: 'Escuchar ¡UFF! y Tango Ballet' },
  { nombre: 'AKor Trío', texto: 'Violín, clarinete y piano, con Gloria Villa y Carolina Cho.' },
  {
    nombre: 'Quinteto y Ensamble de Clarinetes de Buenos Aires',
    texto: 'Además de fundarlos, los dirige.',
    discos: 'Escuchar 5 esquinas porteñas',
  },
  { nombre: 'Proyecto Herrmann', texto: 'Quinteto de clarinete y cuerdas.' },
];

export const OTROS_ENSAMBLES = [
  {
    titulo: 'También formó parte de',
    grupos: [
      'Quinteto de Vientos Argos',
      'Trío Sine Nomine',
      'Quinteto de Vientos de la Universidad Nacional de La Plata',
      'Camerata Omega',
      'Grupo Música Abierta',
    ],
  },
  { titulo: 'En música contemporánea', grupos: ['Ensemble XXI', 'Ensamble del CEAMC', 'Compañía Oblicua', 'Ensamble Bracelet'] },
];

// El primero es el último disco: va destacado en la discografía.
// "enInicio": los cuatro discos que se muestran en el inicio (Senanes no, porque Amalia toca un solo tema), con el
// dato corto que va debajo del título.
// Las tapas van en public/img/discos/ como <foto>-320.jpg y <foto>-<ancho>.jpg.
// "escuchar" lista dónde está el disco (YouTube, Spotify…); "tema" si lleva a un solo tema y no al disco entero.
// "tipo: 'Single'" lo marca como single y lo saltea como «Último disco» en la portada.
// "obras" (opcional) se lee solo en la discografía. Un disco sin "tapa" muestra su título sobre gris.
export const DISCOS = [
  {
    titulo: '¡UFF!',
    enInicio: 'Torre7 Ensamble, 2023',
    anio: '2023',
    con: 'Torre7 Ensamble',
    obras: 'Obras de Frido\u00a0ter\u00a0Beek y Marcelo Katz',
    tapa: { foto: 'uff', ancho: 640 },
    escuchar: [{ donde: 'YouTube', url: 'https://www.youtube.com/watch?v=lGZ6kN9Bbsk&list=OLAK5uy_nKiEEUkg9fuXZ5tDFhNq9NXjx4xWiAuvs' }],
  },
  {
    titulo: 'Tango Ballet',
    enInicio: 'Single de Torre7 Ensamble, 2024',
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
    enInicio: 'Obras de Fernando Lerman, 2017',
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
    enInicio: 'Colección Revista Clásica, 2000',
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
    // en YouTube está solo un tema del disco (\u2060 evita que «Villa-Lobos» se corte en dos renglones)
    escuchar: [{ donde: 'YouTube', tema: 'Villa-\u2060Lobos', url: 'https://www.youtube.com/watch?v=CJMjnJF9fTQ' }],
  },
];

// Videos en YouTube. El primero va destacado, en el inicio y en su página.
// "cuadro": qué imagen de las que publica YouTube se muestra antes de tocarlo. Sin nada, la portada del video;
// 1, 2 o 3 son cuadros del video. Con "tapa" se muestra la tapa de un disco (el video es solo audio).
export const VIDEOS = [
  {
    id: 'GWpFm9QK_Gc',
    obra: 'Huellas en el aire',
    autor: 'Gabriel Senanes',
    dato: 'Estreno mundial, con la Orquesta de Cámara Municipal de Asunción',
    duracion: '19:13',
  },
  {
    id: '6cbLntcnNfM',
    obra: 'Gardeliana',
    yMas: ' y otras obras',
    autor: 'Fernando Lerman',
    dato: 'Con el quinteto de cuerdas de Clariperú',
    duracion: '15:01',
    cuadro: 3, // la portada del video tiene un cartel que tapa a los músicos
  },
  {
    id: 'GArrtUhg93k',
    obra: 'Tango Ballet',
    autor: 'Astor Piazzolla',
    dato: 'Con Torre7 Ensamble',
    duracion: '14:08',
    ampliada: true, // la portada del video muestra los botones de un reproductor: ampliada, quedan fuera del marco
  },
  {
    id: 'CJMjnJF9fTQ',
    obra: 'Quinteto en forma de Choros',
    autor: 'Heitor Villa-Lobos',
    dato: 'Con el Quinteto de Vientos Argos',
    duracion: '10:06',
    tapa: 'argos-radio-clasica',
  },
];

export const ESTRENOS = [
  {
    obra: 'Huellas en el aire',
    autor: 'Gabriel Senanes',
    nota: 'Concierto para clarinete y orquesta, en el X Festival de Asunción, Paraguay.',
    enlace: { a: '/videos', texto: 'Ver el video del estreno' },
  },
  {
    obra: 'Cinco esquinas porteñas',
    autor: 'Fernando Lerman',
    nota: 'Para clarinete y banda, con la Banda Metropolitana de Quito, Ecuador.',
    enlace: { a: '/discos', texto: 'Escuchar el disco' },
  },
];

export const SOLISTA_CON = [
  'Orquesta Sinfónica de Corrientes',
  'Orquesta Estable de Tucumán, tres veces',
  'Orquesta Filarmónica de Río Negro',
  'Orquesta Sinfónica de Santa Fe',
  'Orquesta Sinfónica de Mar del Plata',
  'Orquesta de Cámara de la Universidad Católica de Valparaíso',
  'Orquesta de Cámara Ciudad de Asunción',
];

// PROVISORIO: los niveles, los días y la modalidad de las clases particulares.
export const CLASES = [
  { nombre: 'Clases particulares', texto: 'Para estudiantes de clarinete de todos los niveles. Días y modalidad por consulta.' },
  { nombre: 'Masterclasses', texto: 'En congresos y festivales de Argentina, Brasil, Chile, Perú, Ecuador, Bolivia, México e Italia.' },
  { nombre: 'Talleres de música de cámara', texto: 'En distintas ciudades del país.' },
  { nombre: 'Proyecto VIVO', texto: 'El ensamble de clarinetes que creó y dirige.' },
  {
    nombre: 'Orquestas infantiles y juveniles',
    texto:
      'Trabajó en el programa de la Ciudad de Buenos Aires y en siete giras de la Orquesta Nacional Juvenil del Bicentenario, como capacitadora de docentes y alumnos.',
  },
];

// "logo": el archivo en public/img/marcas/, tomado de la web oficial de cada marca y pasado al color de la tinta.
export const MARCAS = [
  {
    marca: 'Henri Selmer Paris',
    logo: { archivo: 'selmer.svg', ancho: 97, alto: 70 },
    rol: 'Artista Selmer',
    enlace: { url: 'https://www.selmer.fr/en-int/blogs/artistes/amalia-del-giudice', texto: 'Ver su página en Selmer' },
    texto: 'Forma parte del grupo de artistas de la casa francesa de instrumentos de viento.',
  },
  {
    marca: 'BG France',
    logo: { archivo: 'bg.svg', ancho: 114, alto: 114 },
    rol: 'Artista BG',
    enlace: { url: 'https://bgfrance.com/es/blog/amalia-del-giudice-n92', texto: 'Ver su página en BG' },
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

// Foto provisoria de Wikimedia Commons, en Clases y en el inicio. La licencia pide nombrar al autor.
export const CREDITOS = [
  {
    foto: 'Una partitura en el atril',
    autor: 'Garry Knight',
    licencia: 'CC BY 2.0',
    licenciaUrl: 'https://creativecommons.org/licenses/by/2.0',
    pagina: 'https://commons.wikimedia.org/wiki/File:Sheet_music_on_stand_-_Regent_St_Festival_2010_(photo_by_Garry_Knight).jpg',
  },
];
