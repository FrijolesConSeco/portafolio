/* MI CAMINO: línea de tiempo vertical. La línea se dibuja a medida que bajas y
   cada momento toma su lugar cuando la línea lo alcanza; al subir, se desarma.
   Con animaciones desactivadas se ve todo quieto. */
function iniciarCamino() {
  const lista = document.getElementById("camino-lista"), linea = document.getElementById("camino-linea");
  const crear = (etiqueta, clase, texto) => {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  };

  const momentos = DATOS.camino.map((m) => {
    const li = crear("li", m.grande ? "momento grande" : "momento"), h3 = crear("h3"), marca = crear("span", "marca");
    const cubo = crear("span", "cubo"), contenido = crear("div", "momento-texto");
    marca.append(crear("span", "", m.titulo));
    h3.append(marca);
    contenido.append(h3);
    for (const parrafo of m.textos || []) contenido.append(crear("p", "", parrafo));
    li.append(cubo, crear("p", "cuando", m.cuando), contenido);
    lista.append(li);
    return { li, cubo, y: 0 };
  });

  const o = { punta: 0 }; // hasta dónde llega la línea, en px
  let largo = 1;

  // La línea va del primer cubo al último
  function medir() {
    momentos.forEach((m) => { m.y = m.li.offsetTop + m.cubo.offsetTop + m.cubo.offsetHeight / 2; });
    const inicio = momentos[0].y;
    momentos.forEach((m) => { m.y -= inicio; });
    largo = Math.max(1, momentos[momentos.length - 1].y);
    linea.style.top = inicio + "px";
    linea.style.height = largo + "px";
    if (QUIETO) momentos.forEach((m) => m.li.classList.add("llego"));
    else Bucle.activar(paso);
  }

  function paso(dt) {
    const arriba = linea.getBoundingClientRect().top;
    const resto = document.documentElement.scrollHeight - innerHeight - scrollY; // lo que falta para el final de la página
    // La punta va a dos tercios de la pantalla y termina justo al llegar abajo
    const meta = limitar(Math.max(innerHeight * 0.66 - arriba, largo - resto), 0, largo);
    if (o.punta === meta && !o.vpunta) return false;
    resorte(o, "punta", meta, 90, 19, dt);
    const sigue = Math.abs(meta - o.punta) > 0.3 || Math.abs(o.vpunta) > 1;
    if (!sigue) { o.punta = meta; o.vpunta = 0; }
    linea.style.setProperty("--avance", limitar(o.punta / largo, 0, 1).toFixed(4));
    for (const m of momentos) m.li.classList.toggle("llego", o.punta > 0 && o.punta >= m.y - 3);
    return sigue;
  }

  if (!QUIETO) addEventListener("scroll", () => Bucle.activar(paso), { passive: true });
  new ResizeObserver(medir).observe(lista);
}
