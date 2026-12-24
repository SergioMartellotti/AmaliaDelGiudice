// Un texto de data.js: lo que va entre guiones bajos es el nombre de una obra y sale en itálica.
export default function Texto({ children }) {
  return children.split('_').map((parte, i) => (i % 2 ? <cite key={i}>{parte}</cite> : parte));
}
