/* FOTO (sobre-mi.html): llega en piezas desordenadas que se arman solas.
   El cursor o el dedo las aparta, como a las letras del nombre, y vuelven.
   Armada se ve la imagen entera; las piezas solo aparecen al moverse. */
function iniciarFoto() {
  const caja = document.getElementById("foto"), imagen = caja.querySelector("img");
  if (QUIETO) return;
  const LADO = 6; // piezas por lado
  const puntero = { x: 0, y: 0, dentro: false };
  const piezas = [];
  let base = null, inicio = 0;

  for (let i = 0; i < LADO * LADO; i++) {
    const el = document.createElement("span"), columna = i % LADO, fila = Math.floor(i / LADO);
    el.className = "pieza";
    el.style.left = (columna * 100) / LADO + "%";
    el.style.top = (fila * 100) / LADO + "%";
    el.style.backgroundImage = `url("${imagen.src}")`;
    el.style.backgroundPosition = `${(columna * 100) / (LADO - 1)}% ${(fila * 100) / (LADO - 1)}%`;
    piezas.push({ el, columna, fila, x: 0, y: 0, r: 0 });
  }

  function medir() {
    const r = caja.getBoundingClientRect();
    base = { x: r.left + scrollX, y: r.top + scrollY, ancho: r.width };
  }

  function paso(dt, ahora) {
    const lado = base.ancho / LADO, px = puntero.x - base.x, py = puntero.y - base.y;
    let sigue = false;
    for (const o of piezas) {
      let mx = 0, my = 0;
      if (puntero.dentro) {
        const dx = (o.columna + 0.5) * lado - px, dy = (o.fila + 0.5) * lado - py, d = Math.hypot(dx, dy) || 1;
        const empuje = Math.max(0, 1 - d / (lado * 1.9)) ** 1.5 * lado * 0.85;
        mx = (dx / d) * empuje;
        my = (dy / d) * empuje;
      }
      // Se arma de abajo hacia arriba
      if (ahora - inicio > 250 + (LADO - 1 - o.fila) * 90 + o.columna * 25) {
        resorte(o, "x", mx, 70, 14, dt);
        resorte(o, "y", my, 70, 14, dt);
        resorte(o, "r", (mx / lado) * 22, 70, 14, dt);
      } else sigue = true;
      const quieta = !mx && !my && Math.hypot(o.x, o.y) < 0.15 && Math.abs(o.r) < 0.05 && Math.hypot(o.vx || 0, o.vy || 0) < 1;
      if (quieta) o.x = o.y = o.r = o.vx = o.vy = o.vr = 0;
      else sigue = true;
      o.el.style.transform = `translate(${o.x.toFixed(2)}px, ${o.y.toFixed(2)}px) rotate(${o.r.toFixed(2)}deg)`;
    }
    caja.classList.toggle("en-piezas", sigue);
    return sigue;
  }

  function mover(e) {
    const estaba = puntero.dentro;
    if (!base) return;
    puntero.x = e.pageX;
    puntero.y = e.pageY;
    puntero.dentro = e.pageX > base.x && e.pageX < base.x + base.ancho && e.pageY > base.y && e.pageY < base.y + base.ancho;
    if (puntero.dentro || estaba) Bucle.activar(paso);
  }
  const soltar = () => { puntero.dentro = false; if (base) Bucle.activar(paso); };

  addEventListener("pointermove", mover, { passive: true });
  addEventListener("pointerdown", mover, { passive: true });
  addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") soltar(); });
  addEventListener("pointercancel", soltar);
  document.documentElement.addEventListener("pointerleave", soltar);
  new ResizeObserver(() => { if (base) medir(); }).observe(document.body);

  // Empieza cuando la imagen ya cargó; si falla, no pasa nada
  imagen.decode().then(() => {
    medir();
    for (const o of piezas) {
      o.x = azar(-0.45, 0.45) * base.ancho;
      o.y = azar(-0.35, 0.55) * base.ancho;
      o.r = azar(-70, 70);
      caja.append(o.el);
    }
    inicio = performance.now();
    paso(0.001, inicio);
    Bucle.activar(paso);
  }).catch(() => {});
}
