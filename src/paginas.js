// Las páginas aparte del inicio: el nombre que va en la pestaña del navegador y la descripción que muestran
// los buscadores y las vistas previas al compartir un enlace. Se usa en el sitio y en vite.config.js, que al
// publicar crea una carpeta por página (biografia/index.html, etc.) con ese título y esa descripción.
export const PAGINAS = {
  biografia: {
    titulo: 'Biografía',
    descripcion:
      'Biografía de Amalia Del Giudice: su formación en Buenos Aires y París, el Primer Premio de la École Normale de Musique y su carrera como solista.',
  },
  'orquestas-y-ensambles': {
    titulo: 'Orquestas y ensambles',
    descripcion:
      'Las orquestas y los ensambles de Amalia Del Giudice, los estrenos mundiales que hizo y las orquestas con las que tocó como solista.',
  },
  discos: {
    titulo: 'Discos',
    descripcion:
      'Discografía de Amalia Del Giudice con Torre7 Ensamble, el Trío Sine Nomine y el Quinteto de Vientos Argos, con enlaces para escuchar cada disco.',
  },
  videos: {
    titulo: 'Videos',
    descripcion: 'Videos de Amalia Del Giudice en concierto: Senanes, Lerman, Piazzolla y Villa-Lobos.',
  },
  clases: {
    titulo: 'Clases',
    descripcion:
      'Clases de clarinete con Amalia Del Giudice: clases particulares, masterclasses y ensambles de clarinetes con estudiantes.',
  },
  marcas: {
    titulo: 'Marcas',
    descripcion:
      'Amalia Del Giudice es artista de Henri Selmer Paris y de BG France, y especialista de producto de D’Addario Woodwinds para América Latina.',
  },
  equipamiento: {
    titulo: 'Equipamiento',
    descripcion:
      'Cañas y boquillas D’Addario para clarinete, con el asesoramiento de Amalia Del Giudice para elegir el corte y la dureza.',
  },
};

// El inicio y la dirección publicada (para las vistas previas, los buscadores y el mapa del sitio).
export const SITIO = {
  url: 'https://sergiomartellotti.github.io/AmaliaDelGiudice/',
  titulo: 'Amalia Del Giudice, clarinetista',
  descripcion:
    'Amalia Del Giudice, clarinetista argentina. Solista adjunta de la Orquesta Estable del Teatro Argentino de La Plata. Conciertos, discos, clases de clarinete y cañas D’Addario.',
};
