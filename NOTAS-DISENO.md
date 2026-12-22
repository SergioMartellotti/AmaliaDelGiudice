# Amalia Del Giudice: notas de diseño

## Dirección (versión 3, diciembre de 2026)

Un sitio clásico de solista, en la línea de las referencias que pasó el cliente (Pierre Génisson, Martin Fröst, Julian Bliss, David Shifrin). Se descartaron las versiones anteriores:

- **Versión 1:** quedó igual al sitio de Sonora.
- **Versión 2:** un clarinete dibujado como índice. Al cliente le pareció creativa, pero demasiado osada. Además, los dibujos no se parecían a un clarinete real.

## Estructura

El sitio se divide en páginas, cada una con su ítem en el menú: Biografía, Orquestas y ensambles (con los estrenos), Discos, Videos, Clases, Marcas y Equipamiento (cañas y boquillas). Contacto es el formulario del final del inicio, y los botones de Clases y Equipamiento llevan ahí con el motivo ya elegido. El inicio es la portada y un resumen de todo, con links a cada página: la foto en la orquesta con el primer párrafo de la biografía, cuatro discos, un video, los logos de las marcas (de sus webs oficiales, en `public/img/marcas/`), clases y equipamiento (cada uno con su imagen, que en el celular no va para que el inicio sea más corto) y el contacto. Con ocho ítems, el menú pasa al botón «Menú» por debajo de 1160 px. Las páginas están en `src/paginas.js`, cada una con su título y su descripción. Al publicar, `vite.config.js` crea una carpeta por página con ese título y esa descripción (los buscadores y las vistas previas de WhatsApp o redes los leen sin esperar a que cargue el sitio), `404.html` para cualquier otra dirección y `sitemap.xml` con todas las páginas.

**Al compartir el sitio:** la vista previa usa `public/img/compartir.jpg` (1200 × 630): el nombre en Bodoni y el retrato de la portada. Si cambia el retrato, rehacerla con la misma composición. `index.html` también lleva los datos de Amalia para los buscadores (nombre, oficio, conjuntos y redes).

1. **Menú superior fijo:** el nombre a la izquierda y las secciones a la derecha. En celular, un botón «Menú» despliega la lista.
2. **Portada en dos mitades:**
   - a la izquierda, el nombre, «Clarinetista», una frase, dos botones y el último disco;
   - a la derecha, el retrato de Amalia de arriba abajo, dentro del ancho de la página: se recorta fondo a los costados y ella se ve del mismo tamaño que cuando la foto llegaba al borde.
3. **Biografía:** el texto con la foto en la orquesta al costado y, debajo, una franja «Orquestas y ensambles» con la foto de AKor Trío.
4. **Estrenos y conciertos como solista.**
5. **Discografía:** una grilla de tapas cuadradas, de a cuatro en compu. Tango Ballet figura como single, y la portada muestra ¡UFF! como último disco. Debajo de cada disco, «Escuchar en YouTube» (en Senanes y en los dos de Argos lleva a un solo tema y lo nombra). Si se suman Spotify u otras plataformas, se agregan en `escuchar` y la línea pasa a «Escuchar en YouTube y Spotify».
6. **Videos:** cuatro videos reales: Huellas en el aire (Senanes), las obras de Lerman con Clariperú, Tango Ballet con Torre7 y el quinteto de Villa-Lobos. El reproductor de YouTube carga recién al tocar uno.
7. **Clases.**
8. **Marcas que representa:** Selmer, BG y D'Addario, cada una con su logo oficial sobre el nombre. Selmer y BG enlazan a la página de Amalia en cada marca; D'Addario no tiene.
9. **Cañas y boquillas D'Addario:**
   - la página va sobre gris, para que el recuadro y las tarjetas blancas se lean como tales;
   - un recuadro «¿No sabés cuál elegir?» para pedir asesoramiento;
   - dos tarjetas, «Cañas» y «Boquillas». Cada una abre un catálogo encima de la página (idea tomada del visor de Sonora);
   - en el catálogo se pasa de modelo con las flechas, el teclado, deslizando o con las miniaturas. Esc lo cierra;
   - cañas: Reserve Classic, Reserve, Reserve Evolution, Royal Mitchell Lurie, Rico y VENN. Boquillas: Reserve, Reserve Evolution y Graftonite;
   - textos y durezas tomados de daddario.com;
   - cada «Consultar» cierra el catálogo y lleva al formulario con el producto ya escrito.
10. **Contacto:** el formulario y las redes.
11. **Pie oscuro:** el nombre, las secciones en dos columnas y las redes. En el celular, las redes van en una fila debajo.

## Paleta y tipos

| Nombre | Hex | Uso |
|---|---|---|
| blanco | #FFFFFF | fondo |
| gris | #F2F1EE | secciones alternas y formulario |
| tinta | #1F1D1E | texto, botones, banda de videos, pie |
| suave | #5F5A5C | texto secundario |
| bordó | #7B2D3B | acento: línea sobre los títulos, enlace actual, «Clarinetista» |

- **Títulos:** Bodoni Moda.
- **Texto:** Instrument Sans.

## Fotos

- **De Amalia, bajadas de sus páginas públicas:**
  - el retrato de la portada, de Henri Selmer Paris;
  - el retrato con la abrazadera, en Marcas, de BG France;
  - la foto en la orquesta, en Biografía, en 1440 × 1920 (la pasó el cliente);
  - AKor Trío, en Biografía: el afiche del concierto con los datos borrados. La versión entera, sin textos, está en `material/akor-trio-sin-texto.jpg`.
- **De los productos:** las fotos oficiales de daddario.com, en `public/img/productos/`.
- **Provisoria de Wikimedia Commons:** la partitura de Clases, que también se usa en el inicio.
- **Para compartir:** `compartir.jpg` sale del retrato de la portada.

## Pendiente de Amalia

- **Fotos:** los originales en alta resolución y el nombre de cada fotógrafo, antes de publicar.
- **Foto que falta:** una de Amalia dando clase.
- **Productos:** confirmar cuáles de las cañas y boquillas D'Addario vende, en qué cajas y a qué precio.
- **Tapas:** están las siete, solo el frente (van en `tapa` dentro de `src/data.js`). La de 5 esquinas porteñas y la de Senanes llegaron en 500 px; conviene pedirlas más grandes. Confirmar el año del CD 2 de Argos (Colección Revista Clásica): por ahora dice 2000.
- **Correo real:** hoy es `.example`.
- **Datos a confirmar:** precios y productos.
- **Detalle de las clases y los años en la Banda Sinfónica:** están marcados «PROVISORIO» en `src/data.js`.
