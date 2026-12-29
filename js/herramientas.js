/* HERRAMIENTAS: una carta pequeña por herramienta. Al elegir una, los
   proyectos que no la usan bajan de intensidad (filtrar, en proyectos.js).
   Las que no están en ningún proyecto se muestran, pero no son botones. */
function crearIcono(nombre) {
  if (!ICONOS[nombre]) return null;
  const img = document.createElement("img");
  img.className = ICONOS[nombre].includes("-ancho") ? "icono ancho" : "icono";
  img.src = "img/herramientas/" + ICONOS[nombre];
  img.alt = ""; // el nombre ya va en texto al lado
  return img;
}

function iniciarHerramientas(proyectos) {
  const estante = document.getElementById("estante");
  const filtro = document.getElementById("filtro"), texto = document.getElementById("filtro-texto");
  const botones = new Map();
  let elegida = null, orden = 0;

  const crear = (etiqueta, clase, contenido) => {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (contenido) el.textContent = contenido;
    return el;
  };

  DATOS.herramientas.forEach(([grupo, nombres], g) => {
    const fila = crear("div", "grupo"), titulo = crear("h3", "grupo-nombre", grupo), lista = crear("ul", "cartas");
    titulo.id = "grupo-" + g;
    lista.setAttribute("role", "list");
    lista.setAttribute("aria-labelledby", titulo.id);
    for (const nombre of nombres) {
      const usada = DATOS.proyectos.some((p) => p.herramientas.includes(nombre));
      const li = crear("li"), carta = crear(usada ? "button" : "div", "carta");
      const icono = crearIcono(nombre);
      if (icono) carta.append(icono);
      carta.append(nombre);
      if (usada) {
        carta.type = "button";
        carta.setAttribute("aria-pressed", "false");
        carta.addEventListener("click", () => elegir(elegida === nombre ? null : nombre));
        botones.set(nombre, carta);
      }
      const pieza = crear("div");
      pieza.dataset.orden = orden++; // la ordena el scroll (orden-scroll.js)
      pieza.append(carta);
      li.append(pieza);
      lista.append(li);
    }
    fila.append(titulo, lista);
    estante.append(fila);
  });

  function elegir(nombre) {
    elegida = nombre;
    botones.forEach((b, n) => b.setAttribute("aria-pressed", String(n === nombre)));
    filtro.hidden = !nombre;
    if (nombre) texto.replaceChildren(...[crearIcono(nombre), "Con " + nombre].filter(Boolean));
    proyectos.filtrar(nombre);
    if (nombre) document.getElementById("filtro-quitar").focus({ preventScroll: true });
  }
  function quitar() {
    elegir(null);
    document.getElementById("proyectos").focus({ preventScroll: true });
  }

  document.getElementById("filtro-quitar").addEventListener("click", quitar);
  document.getElementById("filtro-otra").addEventListener("click", () => {
    document.getElementById("herramientas").scrollIntoView({ behavior: QUIETO ? "auto" : "smooth" });
    botones.get(elegida).focus({ preventScroll: true });
  });
  // Escape cierra primero el proyecto abierto; si no hay ninguno, quita el filtro
  addEventListener("keydown", (ev) => { if (ev.key === "Escape" && elegida && !proyectos.hayAbierto()) quitar(); }, true);
}
