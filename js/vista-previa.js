/* VISTA PREVIA: muestra la animación (o captura) del proyecto activo.
   Con todo cerrado ocupa la casilla libre de la matriz y se inclina hacia el
   cursor con inercia. Al abrir un proyecto viaja al hueco de su ficha. */
let VistaPrevia; // la crea main.js
function iniciarVistaPrevia() {
  const matriz = document.getElementById("matriz");
  const caja = document.getElementById("vista");
  const lienzo = document.createElement("div"), fondo = document.createElement("div"), marco = document.createElement("div");
  lienzo.className = "vista-lienzo";
  fondo.className = "vista-fondo";
  marco.className = "vista-marco";
  lienzo.append(fondo, marco);
  caja.append(lienzo);

  const o = { x: 0, y: 0, vx: 0, vy: 0 }; // desplazamiento por el cursor
  const meta = { x: 0, y: 0 };
  let proyecto = null, imagen = null, inicio = 0, hueco = null, enPantalla = false, pausaHasta = 0, alarma = 0;

  function paso(dt, ahora) {
    if (!enPantalla || !imagen) return false;
    if (ahora < pausaHasta) return true; // durante el viaje no se dibuja nada nuevo
    if (o.x !== meta.x || o.y !== meta.y) {
      resorte(o, "x", meta.x, 55, 11, dt);
      resorte(o, "y", meta.y, 55, 11, dt);
      if (Math.abs(meta.x - o.x) + Math.abs(meta.y - o.y) < 0.05 && Math.abs(o.vx) + Math.abs(o.vy) < 0.5) { o.x = meta.x; o.y = meta.y; o.vx = o.vy = 0; }
      lienzo.style.transform = o.x || o.y ? `translate(${o.x.toFixed(2)}px, ${o.y.toFixed(2)}px) rotate(${limitar(o.vx * 0.02, -5, 5).toFixed(2)}deg)` : "";
    }
    Figuras.pintar(imagen, proyecto, ahora - inicio);
    if (QUIETO) return false;
    if (o.x !== meta.x || o.y !== meta.y) return true;
    if (imagen.tagName !== "CANVAS") return false;
    // Con el dibujo quieto, el bucle duerme hasta que toque moverse
    const espera = Figuras.pausa(ahora - inicio);
    clearTimeout(alarma);
    if (espera) alarma = setTimeout(despertar, espera);
    return !espera;
  }
  const despertar = () => Bucle.activar(paso);

  // Pone la vista justo encima del hueco de la ficha abierta
  function colocar() {
    if (!hueco) { caja.removeAttribute("style"); return; }
    let x = 0, y = 0;
    for (let el = hueco; el && el !== matriz; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; }
    Object.assign(caja.style, { left: x + "px", top: y + "px", width: hueco.offsetWidth + "px", height: hueco.offsetHeight + "px" });
  }

  if (CON_MOUSE && !QUIETO) {
    addEventListener("pointermove", (e) => {
      if (!enPantalla || hueco) return;
      const r = caja.getBoundingClientRect();
      meta.x = limitar((e.clientX - r.left - r.width / 2) * 0.04, -16, 16);
      meta.y = limitar((e.clientY - r.top - r.height / 2) * 0.04, -14, 14);
      despertar();
    }, { passive: true });
  }
  new IntersectionObserver(([e]) => { enPantalla = e.isIntersecting; if (enPantalla) despertar(); }, { rootMargin: "80px" }).observe(caja);
  addEventListener("resize", () => { colocar(); despertar(); });
  document.fonts.ready.then(colocar);

  return {
    fondo, marco,
    mostrar(p) {
      if (p === proyecto) return;
      proyecto = p;
      imagen = Figuras.crear(p);
      marco.replaceChildren(imagen);
      inicio = performance.now();
      despertar();
    },
    // hueco de la ficha abierta, o null para volver a la casilla libre
    ubicar(nuevoHueco) {
      hueco = nuevoHueco;
      Object.assign(o, { x: 0, y: 0, vx: 0, vy: 0 });
      meta.x = meta.y = 0;
      lienzo.style.transform = "";
      colocar();
      despertar();
    },
    // Dibuja una vez en el tamaño nuevo y espera a que termine el viaje
    pausar(ms) {
      const ahora = performance.now();
      if (imagen) Figuras.pintar(imagen, proyecto, ahora - inicio);
      if (!QUIETO) { pausaHasta = ahora + ms; inicio += ms; }
      despertar();
    },
  };
}
