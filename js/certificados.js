/* CERTIFICADOS (certificados.html): los papeles llegan desordenados y se acomodan.
   Al elegir uno se abre en grande; también con las flechas del teclado. */
function iniciarCertificados() {
  const visor = document.getElementById("visor");
  const foto = document.getElementById("visor-foto"), titulo = document.getElementById("visor-titulo");
  const datos = document.getElementById("visor-datos"), verificar = document.getElementById("visor-verificar");
  const antes = document.getElementById("visor-antes"), despues = document.getElementById("visor-despues");
  const ruta = (c, mini) => `img/certificados/${c.imagen}${mini ? "-mini" : ""}.webp`;
  const crear = (etiqueta, clase, texto) => {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  };
  // Cursos e idiomas van en listas separadas; Anterior y Siguiente se quedan dentro de cada una
  const grupos = [["papeles", DATOS.certificados], ["papeles-idiomas", DATOS.idiomas]].map(([id, certificados]) => {
    const grupo = { certificados }, lista = document.getElementById(id);
    grupo.botones = certificados.map((c, i) => crearPapel(c, i, grupo, lista));
    return grupo;
  });
  let abierto = grupos[0], actual = 0;

  function crearPapel(c, i, grupo, lista) {
    const li = crear("li"), boton = crear("button", "papel"), img = crear("img"), textos = crear("span", "papel-texto");
    li.style.setProperty("--n", i);
    li.style.setProperty("--dx", (i % 2 ? -1 : 1) * (50 + ((i * 67) % 110)) + "px");
    li.style.setProperty("--dy", 40 + ((i * 53) % 90) + "px");
    li.style.setProperty("--dr", (i % 3 === 1 ? 1 : -1) * (5 + ((i * 5) % 8)) + "deg");
    img.src = ruta(c, true);
    img.alt = "";
    img.width = 640; img.height = c.medidas ? Math.round(640 * c.medidas[1] / c.medidas[0]) : 495;
    if (i > 3 || c.medidas) img.loading = "lazy";
    textos.append(crear("strong", "", c.titulo), crear("span", "", `${c.de}, ${c.fecha}`));
    if (c.nota) textos.append(crear("span", "", c.nota));
    boton.type = "button";
    boton.append(img, textos);
    boton.addEventListener("click", () => { abierto = grupo; mostrar(i); visor.showModal(); viajar(img); });
    li.append(boton);
    lista.append(li);
    return boton;
  }

  function mostrar(i) {
    const { certificados } = abierto;
    actual = (i + certificados.length) % certificados.length;
    const c = certificados[actual];
    foto.style.aspectRatio = c.medidas ? c.medidas.join(" / ") : "";
    antes.hidden = despues.hidden = certificados.length < 2;
    foto.style.backgroundImage = `url("${ruta(c, true)}")`; // la miniatura se ve mientras carga la grande
    foto.src = ruta(c);
    foto.alt = `Certificado de ${c.titulo}, ${c.de}`;
    titulo.textContent = c.titulo;
    datos.textContent = `${c.de}, ${c.fecha}`;
    verificar.hidden = !c.verificar;
    if (c.verificar) verificar.href = c.verificar;
  }
  // El papel crece desde su sitio en la lista
  function viajar(img) {
    if (QUIETO) return;
    const a = img.getBoundingClientRect(), b = foto.getBoundingClientRect();
    foto.animate([{ transformOrigin: "0 0", transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width})` }, { transformOrigin: "0 0", transform: "none" }],
      { duration: 480, easing: "cubic-bezier(.2, .8, .2, 1)" });
  }

  antes.addEventListener("click", () => mostrar(actual - 1));
  despues.addEventListener("click", () => mostrar(actual + 1));
  document.getElementById("visor-cerrar").addEventListener("click", () => visor.close());
  visor.addEventListener("click", (ev) => { if (ev.target === visor) visor.close(); });
  visor.addEventListener("keydown", (ev) => {
    if (ev.key === "ArrowLeft") mostrar(actual - 1);
    if (ev.key === "ArrowRight") mostrar(actual + 1);
  });
  visor.addEventListener("close", () => abierto.botones[actual].focus());
}
