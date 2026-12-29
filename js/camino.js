/* MI CAMINO: la sección se queda fija y, al bajar, el recorrido avanza de lado.
   La línea empieza enredada y se endereza; cada momento toma su lugar cuando
   la línea lo alcanza. Con animaciones desactivadas se ve todo quieto. */
function iniciarCamino() {
  const seccion = document.getElementById("camino"), fija = document.getElementById("camino-fija");
  const riel = document.getElementById("camino-riel"), lista = document.getElementById("camino-lista");
  const svg = document.getElementById("camino-linea"), trazo = svg.querySelector("path");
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
    contenido.append(crear("p", "cuando", m.cuando), h3);
    for (const parrafo of m.textos || []) contenido.append(crear("p", "", parrafo));
    li.append(cubo, contenido);
    lista.append(li);
    return { li, cubo, x: 0 };
  });
  if (QUIETO) {
    seccion.classList.add("quieto");
    momentos.forEach((m) => m.li.classList.add("llego"));
    return;
  }

  const PASOS = 900, VUELTAS = 8, ENREDO = 0.62; // parte del recorrido que ocupa el enredo
  const o = { x: 0, punta: 0 }; // avance del riel y de la punta de la línea, en px
  let desde = 0, largo = 1, viaje = 0, largos = [], total = 1;

  // Mide todo y calcula el dibujo de la línea
  function trazar() {
    const mitad = momentos[0].cubo.offsetWidth / 2, y0 = momentos[0].cubo.offsetTop + mitad;
    momentos.forEach((m) => { m.x = lista.offsetLeft + m.li.offsetLeft + m.cubo.offsetLeft + mitad; });
    desde = momentos[0].x;
    largo = Math.max(1, momentos[momentos.length - 1].x - desde);
    viaje = Math.max(0, riel.offsetWidth - fija.clientWidth);
    seccion.style.height = fija.offsetHeight + viaje + "px"; // cuánto hay que bajar para recorrerlo
    const radio = (y0 - 8) / 2;
    let d = "", ax = 0, ay = 0;
    largos = []; total = 0;
    for (let i = 0; i <= PASOS; i++) {
      const t = i / PASOS, s = Math.min(1, t / ENREDO), a = s * VUELTAS * Math.PI * 2;
      const r = radio * (1 - s) ** 1.1 * (0.76 + 0.24 * Math.sin(a * 0.37 + 1));
      const x = desde + t * largo + Math.sin(a) * r, y = y0 - (1 - Math.cos(a)) * r; // las vueltas van hacia arriba: abajo está el texto
      if (i) total += Math.hypot(x - ax, y - ay);
      largos.push(total);
      d += (i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1);
      ax = x; ay = y;
    }
    trazo.setAttribute("d", d);
    trazo.style.strokeDasharray = total;
    dibujar();
    Bucle.activar(paso);
  }

  function dibujar() {
    riel.style.transform = `translateX(${(-o.x).toFixed(1)}px)`;
    const t = limitar((o.punta - desde) / largo, 0, 1), k = t * PASOS, i = Math.min(PASOS - 1, Math.floor(k));
    trazo.style.strokeDashoffset = (total - (largos[i] + (largos[i + 1] - largos[i]) * (k - i))).toFixed(1);
    for (const m of momentos) m.li.classList.toggle("llego", o.punta >= m.x - 3);
  }

  function paso(dt) {
    const arriba = seccion.getBoundingClientRect().top - BARRA, ancho = fija.clientWidth;
    const metaX = limitar(-arriba, 0, viaje);
    // La punta va por delante; mientras la sección entra a la pantalla, empieza a dibujarse
    const entrada = limitar(1 - arriba / (fija.offsetHeight * 0.7), 0, 1);
    const metaPunta = Math.min(metaX + ancho * 0.68 * entrada, desde + largo);
    if (o.x === metaX && o.punta === metaPunta && !o.vx && !o.vpunta) return false;
    resorte(o, "x", metaX, 190, 27, dt);
    resorte(o, "punta", metaPunta, 90, 19, dt);
    const sigue = Math.abs(metaX - o.x) + Math.abs(metaPunta - o.punta) > 0.3 || Math.abs(o.vx) + Math.abs(o.vpunta) > 1;
    if (!sigue) { o.x = metaX; o.punta = metaPunta; o.vx = o.vpunta = 0; }
    dibujar();
    return sigue;
  }

  addEventListener("scroll", () => Bucle.activar(paso), { passive: true });
  const medidor = new ResizeObserver(trazar);
  medidor.observe(fija);
  medidor.observe(lista);
}
