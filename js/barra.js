/* BARRA SUPERIOR: marca el apartado que estás viendo, lleva a cada uno con un
   desplazamiento suave y, en celular, abre y cierra el menú. */
function iniciarBarra() {
  const barra = document.getElementById("barra"), boton = document.getElementById("barra-boton");
  const abrir = (si) => {
    barra.classList.toggle("abierta", si);
    boton.setAttribute("aria-expanded", String(si));
  };
  boton.addEventListener("click", () => abrir(!barra.classList.contains("abierta")));
  addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || !barra.classList.contains("abierta")) return;
    abrir(false);
    boton.focus();
  });
  document.addEventListener("click", (e) => { if (!barra.contains(e.target)) abrir(false); });

  // Solo los enlaces a apartados de esta misma página
  const enlaces = new Map();
  for (const a of barra.querySelectorAll('a[href^="#"]')) {
    const seccion = document.querySelector(a.hash);
    if (!seccion.hasAttribute("tabindex")) seccion.tabIndex = -1; // el teclado sigue desde ahí
    enlaces.set(seccion, a);
    a.addEventListener("click", (e) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      abrir(false);
      history.pushState(null, "", a.hash);
      seccion.focus({ preventScroll: true });
      seccion.scrollIntoView({ behavior: QUIETO ? "auto" : "smooth" });
    });
  }
  // Actual = el apartado que cruza el centro de la pantalla
  const vigia = new IntersectionObserver((cambios) => {
    for (const c of cambios) {
      if (c.isIntersecting) enlaces.get(c.target).setAttribute("aria-current", "true");
      else enlaces.get(c.target).removeAttribute("aria-current");
    }
  }, { rootMargin: "-50% 0px -50% 0px" });
  enlaces.forEach((_, seccion) => vigia.observe(seccion));

  // Al entrar desde otra página (index.html#camino), la primera imagen ya sale en ese apartado.
  // Al recargar o volver atrás, el navegador recuerda la posición.
  const destino = location.hash && document.getElementById(location.hash.slice(1));
  const [entrada] = performance.getEntriesByType("navigation");
  if (destino && (!entrada || entrada.type === "navigate")) destino.scrollIntoView({ behavior: "instant" });
}
