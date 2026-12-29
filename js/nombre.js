/* PORTADA: las letras del nombre empiezan fuera de lugar y se ordenan.
   Después, el cursor (o el scroll en celular) las aparta y vuelven solas.
   El hueco naranja marca el sitio de cada letra. */
function iniciarNombre() {
  const h1 = document.querySelector("h1");
  const caja = document.getElementById("nombre");
  const puntero = { x: 0, y: 0, dentro: false };
  let letras = [], inicio = 0, anchoVentana = innerWidth;

  function armar(desordenar) {
    caja.textContent = "";
    letras = [];
    const lineas = innerWidth < 760 ? DATOS.nombre.join(" ").split(" ") : DATOS.nombre;
    const ancho = h1.clientWidth;

    for (const texto of lineas) {
      const linea = document.createElement("span");
      linea.className = "nombre-linea";
      for (const caracter of texto) {
        if (caracter === " ") { linea.append(" "); continue; }
        const hueco = document.createElement("span");
        const letra = document.createElement("span");
        hueco.className = "hueco";
        letra.className = "letra";
        letra.textContent = caracter;
        hueco.append(letra);
        linea.append(hueco);
        letras.push({
          hueco, letra,
          x: desordenar ? azar(-ancho * 0.2, ancho * 0.2) : 0,
          y: desordenar ? azar(-90, 160) : 0,
          r: desordenar ? azar(-50, 50) : 0,
        });
      }
      caja.append(linea);
    }

    // La línea más larga ocupa todo el ancho; en pantallas bajas, manda el alto
    const filas = [...caja.children];
    const masLarga = Math.max(...filas.map((f) => f.offsetWidth));
    const cuerpo = Math.min((98.5 * ancho) / masLarga, ((innerHeight - BARRA) * (innerWidth < 760 ? 0.62 : 0.43)) / (filas.length * 0.92));
    filas.forEach((f) => { f.style.fontSize = cuerpo + "px"; });

    const base = h1.getBoundingClientRect();
    for (const o of letras) {
      const r = o.hueco.getBoundingClientRect();
      o.cx = r.left - base.left + r.width / 2;
      o.cy = r.top - base.top + r.height / 2;
      o.alto = r.height;
    }
    inicio = performance.now();
    if (!QUIETO) Bucle.activar(paso);
  }

  function paso(dt, ahora) {
    const base = h1.getBoundingClientRect();
    const px = puntero.x - base.left, py = puntero.y - base.top;
    let sigue = false;

    for (const o of letras) {
      let mx = 0, my = 0;
      if (puntero.dentro) {
        const dx = o.cx - px, dy = o.cy - py, d = Math.hypot(dx, dy) || 1;
        const empuje = Math.max(0, 1 - d / (o.alto * 1.15)) ** 2 * o.alto * 0.75;
        mx = (dx / d) * empuje;
        my = (dy / d) * empuje;
      }
      // Al cargar se ordenan de izquierda a derecha
      if (ahora - inicio > 450 + o.cx * 0.35) {
        resorte(o, "x", mx, 60, 12, dt);
        resorte(o, "y", my, 60, 12, dt);
        resorte(o, "r", mx * 0.28, 60, 12, dt);
      } else sigue = true;

      const lejos = Math.hypot(o.x, o.y);
      const quieta = lejos < 0.1 && Math.abs(o.r) < 0.05 && Math.hypot(o.vx || 0, o.vy || 0) < 0.5 && !mx && !my;
      if (quieta) o.x = o.y = o.r = 0;
      else sigue = true;
      o.letra.style.transform = `translate(${o.x.toFixed(2)}px, ${o.y.toFixed(2)}px) rotate(${o.r.toFixed(2)}deg)`;
      o.hueco.style.setProperty("--vacio", limitar(lejos / (o.alto * 0.16) - 0.1, 0, 1).toFixed(2));
    }
    return sigue;
  }

  function mover(e) {
    const r = h1.getBoundingClientRect();
    const estaba = puntero.dentro;
    puntero.x = e.clientX;
    puntero.y = e.clientY;
    puntero.dentro = e.clientY > r.top - 80 && e.clientY < r.bottom + 80;
    if (puntero.dentro || estaba) Bucle.activar(paso);
  }
  const soltar = () => { puntero.dentro = false; Bucle.activar(paso); };

  if (!QUIETO) {
    addEventListener("pointermove", mover, { passive: true });
    addEventListener("pointerdown", mover, { passive: true });
    addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") soltar(); });
    addEventListener("pointercancel", soltar);
    document.documentElement.addEventListener("pointerleave", soltar);

    // Sin mouse: el scroll recorre el nombre en diagonal
    if (!CON_MOUSE) {
      let espera;
      addEventListener("scroll", () => {
        const r = h1.getBoundingClientRect();
        if (r.bottom < 0) return;
        const avance = limitar(-r.top / (r.height * 0.8) + 0.1, 0, 1);
        puntero.x = r.left + r.width * avance;
        puntero.y = r.top + r.height * avance;
        puntero.dentro = avance > 0.11 && avance < 1;
        Bucle.activar(paso);
        clearTimeout(espera);
        espera = setTimeout(soltar, 500);
      }, { passive: true });
    }
  }
  addEventListener("resize", () => {
    if (innerWidth === anchoVentana) return; // en celular la barra del navegador cambia solo el alto
    anchoVentana = innerWidth;
    armar(false);
  });

  document.fonts.load('750 100px "Bricolage Grotesque"').finally(() => armar(!QUIETO));
}
