# Amalia Del Giudice: notas de diseño

**Cómo verlo:** `npm install` y `npm run dev`. Publicado en https://sergiomartellotti.github.io/AmaliaDelGiudice/ (se actualiza solo con cada push a `main`).

## Dirección (versión 3, diciembre de 2026)

Un sitio clásico de solista, en la línea de las referencias que pasó el cliente (Pierre Génisson, Martin Fröst, Julian Bliss, David Shifrin). Los datos se componen como en un programa de concierto: la obra en itálica, el autor en redonda y el resto en la letra del texto, sin etiquetas en mayúsculas.

**Cómo se separa el contenido:** dos secciones seguidas sobre blanco llevan una línea fina en el medio (`.seccion--sigue`); si no, cambia el fondo. Las listas de datos van en filas, con el rótulo a la izquierda, los datos a la derecha y una línea entre una y otra (`.filas`).

**Se probó y se descartó:**

- **Versión 1:** quedó igual al sitio de Sonora.
- **Versión 2:** un clarinete dibujado como índice. Al cliente le pareció creativa, pero demasiado osada, y los dibujos no se parecían a un clarinete real.
- **Fondo celeste:** quedó en su rama, no gustó.
- **Portada con la foto hasta el borde de la pantalla:** no se veía centrado. Las fotos van dentro del ancho de la página.
- **Contratapas de los discos:** solo va la tapa.
- **Textos que aparecen al bajar:** se mueven solo las imágenes.
- **Secciones separadas solo con aire, sin líneas:** al cliente le pareció desordenado.
- **Las ciudades de las masterclasses en grande, en Clases:** no sumaba. Quedó una fila en la lista.

## Estructura

Cada página tiene su ítem en el menú. Contacto es el formulario del final del inicio, y los botones de Clases, Equipamiento y Estrenos llevan ahí con el motivo ya elegido.

- **Inicio:** portada y un resumen de todo, con links a cada página. En el celular, Clases y Equipamiento van sin imagen para que sea más corto. **La portada está aprobada: no tocarla.** La biografía empieza por el cargo actual, a pedido del cliente, aunque repita algo de la portada. Los logos van centrados, cada uno en su columna.
- **Biografía:** un párrafo destacado y cuatro capítulos. En compu, la foto acompaña la lectura.
- **Orquestas y ensambles:** tres partes: las orquestas en filas (actualmente, de 1992 a 2016, también integró), los ensambles sobre gris con la foto de AKor Trío, y los estrenos.
- **Discos:** ¡UFF!, el último disco, va en un recuadro gris que ocupa dos lugares (en el celular, una franja de borde a borde), y los otros seis en grilla. Tango Ballet es un single. En Senanes y en los dos de Argos, el link lleva a un solo tema y lo nombra. Si se suman otras plataformas, van en `escuchar` dentro de `src/data.js`.
- **Videos:** sobre fondo oscuro, uno grande y tres más. YouTube carga recién al tocarlos. El botón de reproducir va en la esquina para no tapar a los músicos.
- **Clases:** las cinco propuestas, en filas.
- **Marcas:** Selmer y BG enlazan a la página de Amalia en cada marca; D'Addario no tiene.
- **Equipamiento:** dos tarjetas, «Cañas» y «Boquillas», que abren un catálogo encima de la página (idea tomada del visor de Sonora). Se pasa con flechas, teclado, dedo o miniaturas, y «Consultar» lleva al formulario con el producto escrito. Textos y durezas, de daddario.com.
- **Pie:** bordó, con las secciones, las redes y los créditos de las fotos.

Las páginas están en `src/paginas.js`, con su título y su descripción. Al publicar, `vite.config.js` crea una carpeta por página, `404.html` y `sitemap.xml`. `index.html` lleva los datos de Amalia para los buscadores.

## Colores

| Nombre | Hex | Uso |
|---|---|---|
| blanco | #FFFFFF | fondo |
| gris | #F2F1EE | contacto, equipamiento, ensambles y último disco |
| tinta | #1F1D1E | texto, botones y franja de videos |
| suave | #5F5A5C | texto secundario |
| línea | #D3CEC7 | bajo la cabecera, entre secciones y entre filas |
| borde | #8A8581 | bordes de los campos |
| bordó | #7B2D3B | acento: enlaces, página actual y pie |
| error | #A32A1C | avisos del formulario |

## Letras

- **Bodoni Moda** para títulos, obras y nombres. **Instrument Sans** para el texto.
- Los tamaños son siete, en variables `--letra-…`, más los propios de la portada.
- Bodoni afina los trazos cuando crece, y en una pantalla común los de los títulos desaparecían. Por eso el corte se elige a mano (`--corte-titulo`, `--corte-obra`, `--corte-nombre`). En CSS, `font-variation-settings` va siempre después de `font`, que lo borra.
- «Respaldo Serif» y «Respaldo Sans» son letras del sistema ajustadas para ocupar lo mismo: al llegar las del sitio, los renglones casi no se mueven.

## Tamaños de pantalla

- **1159 px o menos:** el menú pasa al botón «Menú».
- **1100:** discos de a tres.
- **899:** tablet, con la portada y el resumen en una columna y el catálogo a pantalla completa.
- **699:** celular, todo en una columna.
- **359:** nombre y botón más chicos.

## Movimiento

Una sola curva y tres duraciones. Al cambiar de página, la foto que se tocó viaja a su lugar en la página nueva y la línea del menú se desliza al ítem actual. Con «reducir movimiento» activado, nada se anima.

## Fotos

- **De Amalia, bajadas de sus páginas públicas:**
  - el retrato de la portada, de Henri Selmer Paris. De ahí sale también `compartir.jpg`, la vista previa al compartir el sitio;
  - el retrato con la abrazadera, en Marcas, de BG France;
  - la foto en la orquesta, en Biografía, de sus redes (la pasó el cliente en 1440 × 1920);
  - AKor Trío, en Orquestas y ensambles: el afiche de un concierto con los datos borrados. La versión entera está en `material/akor-trio-sin-texto.jpg`.
- **De los productos:** las oficiales de daddario.com, en `public/img/productos/`.
- **De los videos:** las imágenes que publica YouTube.
- **Provisoria, de Wikimedia Commons:** la partitura de Clases y del inicio, de Garry Knight (CC BY 2.0, que pide nombrarlo: está en los créditos del pie). Se probó cambiarla por un detalle de las manos de Amalia y el cliente prefirió la partitura.

La biografía sale de https://www.ecpba-clarinetes.com/amaliadelgiudice.

## Pendiente de Amalia

- **Correo real:** hoy es `.example`, así que las consultas del formulario no le llegan.
- **Fotos:** los originales en alta resolución, el nombre de cada fotógrafo y su permiso. Falta una de ella dando clase.
- **Biografía:** que la lea y la apruebe.
- **Clases:** niveles, días y modalidad.
- **Productos:** cuáles vende, en qué cajas y a qué precio.
- **Discos:** el año del CD 2 de Argos (dice 2000) y tapas más grandes de 5 esquinas porteñas y Senanes, que llegaron en 500 px.
- **Nombre exacto de la orquesta de Asunción:** según la fuente, «Orquesta de Cámara Municipal de Asunción» u «Orquesta de Cámara Ciudad de Asunción». El sitio usa las dos.
- **Dominio propio**, si va a tener. Hay que cambiar `base` en `vite.config.js`.
