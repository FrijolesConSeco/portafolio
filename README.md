# Portafolio de Jose Fabrizio Castillo Mayorca

Página personal hecha con HTML, CSS y JavaScript, sin frameworks ni instalación.

## Verla en la computadora

Abre `index.html` en el navegador, o desde esta carpeta ejecuta:

```
python3 -m http.server 8000
```

y entra a http://localhost:8000

## Cambiar el contenido

Casi todos los textos están en `js/datos.js`, con comentarios que explican cómo agregar un proyecto, una herramienta, un momento de "Mi camino" o un certificado.

- **Certificado nuevo:** guarda dos imágenes en `img/certificados/`: `nombre.webp` (grande) y `nombre-mini.webp` (640 px de ancho). Luego copia un bloque de `certificados` o `idiomas` en `js/datos.js`.
- **Herramienta nueva:** guarda su logo en `img/herramientas/` y agrégalo en `ICONOS`.
- **Foto:** reemplaza `img/foto.webp` por otra imagen cuadrada.
- **Colores:** están al inicio de `css/estilos.css`. El fondo de cada apartado se cambia en el HTML con `tono-oscuro`, `tono-amarillo` o `tono-naranja`.

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Página principal |
| `certificados.html` | Certificados de cursos e idiomas |
| `sobre-mi.html` | Sobre mí y contacto |
| `css/estilos.css` | Colores, tamaños y diseño en cada pantalla |
| `js/datos.js` | Contenido |
| `js/main.js` | Llena la página principal y enciende los efectos |
| `js/fisica.js` | Movimiento con resortes que usan los demás efectos |
| `js/nombre.js` | Letras del nombre en la portada |
| `js/proyectos.js` | Fichas de proyectos: abrir, cerrar y filtrar |
| `js/matriz.js`, `js/figuras.js`, `js/vista-previa.js` | Movimiento de las fichas, dibujos animados y vista previa del proyecto |
| `js/herramientas.js` | Herramientas y sus íconos |
| `js/orden-scroll.js` | Piezas que se ordenan al bajar |
| `js/camino.js` | Línea de tiempo de "Mi camino" |
| `js/llegada.js` | Entrada limpia a un apartado desde otra página |
| `js/barra.js` | Barra superior y menú en celular |
| `js/enlaces.js` | Enlaces que reaccionan al cursor |
| `js/certificados.js` | Lista y visor de certificados |
| `js/sobre-mi.js` | Textos de Sobre mí y contacto |
| `img/`, `fuentes/` | Imágenes, logos y tipografía |

Las licencias de los logos están en `img/herramientas/LICENCIAS.txt` y `img/redes/LICENCIAS.txt`.
