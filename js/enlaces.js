/* ENLACES: se acercan un poco al cursor y su subrayado crece con la cercanía. */
function crearEnlace([texto, url, icono]) {
  const a = document.createElement("a");
  a.className = "enlace";
  a.href = url;
  a.textContent = texto;
  if (icono) {
    const img = document.createElement("img");
    img.src = "img/redes/" + icono;
    img.alt = ""; // el texto del enlace ya dice qué es
    a.prepend(img);
  }
  if (/^https?:/.test(url)) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
}

// "enTodaLaPagina": en la principal solo hay enlaces arriba y así no se gasta de más
function iniciarEnlaces(enTodaLaPagina) {
  if (QUIETO || !CON_MOUSE) return;
  const ALCANCE = 80;
  const cursor = { x: -999, y: -999 };
  const imanes = [...document.querySelectorAll(".enlace:not(.ver-detalle)")].map((el) => ({ el, x: 0, y: 0, c: 0 }));

  function paso(dt) {
    let sigue = false;
    for (const o of imanes) {
      const r = o.el.getBoundingClientRect();
      if (!r.width) continue;
      const izq = r.left - o.x, arr = r.top - o.y; // posición sin el desplazamiento
      const fx = Math.max(izq - cursor.x, 0, cursor.x - izq - r.width), fy = Math.max(arr - cursor.y, 0, cursor.y - arr - r.height);
      const c = Math.max(0, 1 - Math.hypot(fx, fy) / ALCANCE);
      resorte(o, "x", limitar((cursor.x - izq - r.width / 2) * 0.14, -7, 7) * c, 110, 17, dt);
      resorte(o, "y", limitar((cursor.y - arr - r.height / 2) * 0.18, -6, 6) * c, 110, 17, dt);
      resorte(o, "c", c, 110, 20, dt);
      if (c || Math.abs(o.x) + Math.abs(o.y) + Math.abs(o.c) > 0.02) sigue = true;
      else o.x = o.y = o.c = 0;
      o.el.style.transform = o.x || o.y ? `translate(${o.x.toFixed(2)}px, ${o.y.toFixed(2)}px)` : "";
      o.el.style.setProperty("--cerca", limitar(o.c, 0, 1).toFixed(3));
    }
    return sigue;
  }
  addEventListener("pointermove", (e) => { cursor.x = e.clientX; cursor.y = e.clientY; if (enTodaLaPagina || scrollY < innerHeight) Bucle.activar(paso); }, { passive: true });
}
