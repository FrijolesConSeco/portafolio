/* PROYECTOS: arma las fichas, marca la activa y abre su detalle.
   El viaje de las fichas al reordenarse está en matriz.js. */
function iniciarProyectos() {
  const seccion = document.getElementById("proyectos");
  const matriz = document.getElementById("matriz");
  const lista = document.getElementById("lista-proyectos");
  // Cuánto se sale de su lugar cada ficha cuando otra está activa
  const corridos = [-5, 6, 7, -6, 5, 6], caidos = [4, -5, 5, 5, -4, 3], giros = [-0.7, 0.6, 0.9, 0.7, -0.8, 0.6];
  const fichas = [];
  let abierta = null, senalada = null;

  const crear = (etiqueta, clase, texto) => {
    const el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto) el.textContent = texto;
    return el;
  };
  function dato(nombre, contenido) {
    const dl = crear("dl", "dato"), dd = crear("dd");
    if (Array.isArray(contenido)) dd.append(...contenido.map((parrafo) => crear("p", "", parrafo)));
    else dd.append(contenido);
    dl.append(crear("dt", "", nombre), dd);
    return dl;
  }

  // Lo que se ve siempre: título, qué hace, contexto corto y herramientas
  function armarResumen(p, h3) {
    const caja = crear("div", "resumen"), herramientas = crear("ul", "herramientas");
    caja.append(h3, crear("p", "que-hace", p.queHace));
    for (const aviso of p.avisos || []) { const el = crear("p", "aviso"); el.append(crear("span", "", aviso)); caja.append(el); }
    herramientas.setAttribute("aria-label", "Herramientas");
    herramientas.setAttribute("role", "list");
    for (const nombre of p.herramientas) {
      const li = crear("li", "herramienta");
      li.title = nombre;
      const icono = crearIcono(nombre);
      if (icono) li.append(icono);
      else li.classList.add("sin-icono");
      li.append(crear("span", "nombre-herramienta", nombre)); // cerrada: solo para lectores de pantalla; abierta: visible
      herramientas.append(li);
    }
    caja.append(herramientas);
    return caja;
  }
  // Lo que aparece al hacer clic
  function armarDetalle(p) {
    const caja = crear("div", "detalle");
    for (const [nombre, valor] of p.detalles || []) caja.append(dato(nombre, valor));
    if (p.enlaces) { const el = crear("p", "enlaces"); p.enlaces.forEach((x) => el.append(crearEnlace(x))); caja.append(el); }
    // 6 apartados = 3 columnas; 4 = 2 columnas; 1 = 1 columna
    const total = (p.detalles || []).length;
    caja.style.setProperty("--columnas", total === 4 ? 2 : limitar(total, 1, 3));
    [...caja.children].forEach((el, n) => {
      el.style.setProperty("--n", n);
      el.style.setProperty("--dx", (n % 2 ? -1 : 1) * (24 + ((n * 37) % 36)) + "px");
      el.style.setProperty("--dy", ((n * 53) % 50) + 6 + "px");
      el.style.setProperty("--dr", (n % 2 ? 1 : -1) * (3 + ((n * 3) % 5)) + "deg");
    });
    return caja;
  }

  DATOS.proyectos.forEach((p, i) => {
    const li = crear("li"), entrada = crear("div", "entrada"), tarjeta = crear("article", "tarjeta"), fondo = crear("div", "fondo");
    li.style.setProperty("--corrido", corridos[i % 6] + "px");
    li.style.setProperty("--caido", caidos[i % 6] + "px");
    li.style.setProperty("--giro", giros[i % 6] + "deg");
    // Con pocos apartados, la figura ocupa un lado completo de la ficha abierta
    const apartados = (p.detalles || []).length;
    if (apartados <= 4) li.classList.add(apartados <= 1 ? "un-apartado" : "pocos-apartados");

    const h3 = crear("h3"), boton = crear("button", "proyecto-boton"), titulo = crear("span", "proyecto-titulo"), marca = crear("span", "marca");
    boton.type = "button";
    boton.setAttribute("aria-expanded", "false");
    boton.setAttribute("aria-controls", "detalle-" + i);
    marca.append(crear("span", "", p.titulo));
    titulo.append(marca);
    boton.append(titulo);
    h3.append(boton);

    const resumen = armarResumen(p, h3), hueco = crear("div", "hueco-figura"), detalle = armarDetalle(p);
    detalle.id = "detalle-" + i;
    // Indicación visual; el botón real es el título
    const ver = crear("span", "enlace ver-detalle", "Ver detalles");
    ver.setAttribute("aria-hidden", "true");
    resumen.append(ver);

    entrada.dataset.orden = i; // la ordena el scroll (orden-scroll.js)
    const cuerpo = crear("div", "cuerpo");
    cuerpo.append(resumen, hueco, detalle);
    tarjeta.append(fondo, cuerpo);
    entrada.append(tarjeta);
    li.append(entrada);
    lista.append(li);

    // "textos" son las piezas que viajan dentro de la ficha (matriz.js)
    const ficha = { p, li, boton, ver, hueco, fondo, textos: [...resumen.children] };
    fichas.push(ficha);

    li.addEventListener("animationend", (ev) => { if (ev.target === li) quedarse(ficha); });

    tarjeta.addEventListener("click", (ev) => {
      // Abierta, solo se cierra con el título o "Ocultar detalles", para poder leer y copiar
      if (abierta === ficha && !ev.target.closest("button, .ver-detalle")) return;
      if (!ev.target.closest("button") && String(getSelection())) return; // está seleccionando texto
      alternar(ficha);
    });
    if (CON_MOUSE) {
      tarjeta.addEventListener("pointerenter", () => senalar(ficha));
      tarjeta.addEventListener("pointerleave", () => senalar(null));
    }
    boton.addEventListener("focus", () => { if (boton.matches(":focus-visible")) senalar(ficha); });
    boton.addEventListener("blur", () => { if (senalada === ficha) senalar(null); });
  });
  if (fichas.length) VistaPrevia.mostrar(fichas[0].p);

  function senalar(ficha) {
    // Con una herramienta elegida, solo se resaltan los proyectos que la usan
    if (ficha && matriz.classList.contains("filtrado") && !ficha.li.classList.contains("coincide")) ficha = null;
    senalada = ficha;
    matriz.classList.toggle("hay-activo", Boolean(ficha));
    fichas.forEach((f) => f.li.classList.toggle("activo", f === ficha));
    if (ficha && !abierta) VistaPrevia.mostrar(ficha.p);
  }

  // Quita lo que se usó para despedir a una ficha
  function quedarse(f) {
    f.li.classList.remove("saliendo");
    for (const lado of ["left", "top", "width", "height"]) f.li.style[lado] = "";
  }

  function alternar(ficha) {
    const abrir = abierta !== ficha;
    const enPantalla = innerWidth >= 1000; // en computadora la sección siempre llena la pantalla
    const cajas = abrir ? fichas.map(({ li }) => [li.offsetLeft, li.offsetTop, li.offsetWidth, li.offsetHeight]) : null;

    Matriz.reorganizar({
      cambiar() {
        abierta = abrir ? ficha : null;
        matriz.classList.toggle("con-abierto", abrir);
        fichas.forEach((f, i) => {
          const si = f === abierta;
          quedarse(f);
          f.li.classList.toggle("ultima", f === ficha);
          if (abrir && !si && !QUIETO) { // se despide desde el lugar donde estaba
            f.li.classList.add("saliendo");
            ["left", "top", "width", "height"].forEach((lado, n) => { f.li.style[lado] = cajas[i][n] + "px"; });
          }
          f.li.classList.toggle("abierto", si);
          f.boton.setAttribute("aria-expanded", String(si));
          f.ver.textContent = si ? "Ocultar detalles" : "Ver detalles";
        });
        if (abrir) VistaPrevia.mostrar(ficha.p);
        VistaPrevia.ubicar(abierta && ficha.hueco);
      },
      cajas: [ficha.fondo, VistaPrevia.fondo],
      textos: ficha.textos,
      dibujos: [VistaPrevia.marco],
      aparecen: abrir ? [] : fichas.filter((f) => f !== ficha).map((f) => f.li),
      ancla: enPantalla ? null : ficha.li,
      minimo: abrir ? -Infinity : BARRA + innerHeight * 0.04,
    });
    VistaPrevia.pausar(Matriz.DURACION);

    // Que quede a la vista
    const behavior = QUIETO ? "auto" : "smooth";
    if (!enPantalla) { if (abrir) scrollTo({ top: matriz.getBoundingClientRect().top + scrollY - BARRA - innerHeight * 0.03, behavior }); }
    else if (Math.abs(seccion.getBoundingClientRect().top - BARRA) > 4) seccion.scrollIntoView({ behavior });
  }

  addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape" || !abierta) return;
    const ficha = abierta;
    alternar(ficha);
    ficha.boton.focus({ preventScroll: true });
  });

  // Sin mouse: se resalta la ficha que pasa por el centro de la pantalla
  if (!CON_MOUSE) {
    addEventListener("scroll", () => {
      const centro = innerHeight * 0.45;
      const cerca = abierta || innerWidth >= 640 ? null : fichas.find((f) => { const r = f.li.getBoundingClientRect(); return r.top <= centro && r.bottom >= centro; });
      if ((cerca || null) !== senalada) senalar(cerca || null);
    }, { passive: true });
  }

  // Atenúa los proyectos que no usan la herramienta; con null vuelven todos
  function filtrar(herramienta) {
    if (herramienta && abierta) alternar(abierta);
    matriz.classList.toggle("filtrado", Boolean(herramienta));
    if (herramienta) senalar(null);
    let primera = null;
    for (const f of fichas) {
      const usa = Boolean(herramienta) && f.p.herramientas.includes(herramienta);
      f.li.classList.toggle("coincide", usa);
      if (usa && !primera) primera = f;
    }
    if (!primera) return;
    VistaPrevia.mostrar(primera.p);
    VistaPrevia.pausar(700); // la figura espera a que termine de subir la página
    // Siempre sube hasta el inicio de la sección
    scrollTo({ top: seccion.getBoundingClientRect().top + scrollY - BARRA, behavior: QUIETO ? "auto" : "smooth" });
  }
  return { filtrar, hayAbierto: () => Boolean(abierta) };
}
