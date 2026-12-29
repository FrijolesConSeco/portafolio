/* SCROLL: todo elemento con data-orden entra fuera de lugar y se va
   acomodando a medida que avanzas. El movimiento depende del scroll:
   si retrocedes, se desordena. */
function iniciarOrdenScroll() {
  if (QUIETO) return;
  // Cada zona se ordena según su propia altura en pantalla: "fin" es donde ya está todo en su lugar
  const zonas = [
    { el: document.getElementById("matriz"), fin: 0.16, tramo: 0.6, demora: 0.02, fuerza: 1, finColumna: 0.68 },
    { el: document.getElementById("estante"), fin: 0.58, tramo: 0.4, demora: 0, fuerza: 0.6, finColumna: 0.8 },
    { el: document.getElementById("tiras"), fin: 0.68, tramo: 0.34, demora: 0, fuerza: 0.9, finColumna: 0.8 },
  ];
  const piezas = [...document.querySelectorAll("[data-orden]")].map((el) => {
    const n = Number(el.dataset.orden) || 0;
    return {
      el, n, zona: zonas.find((z) => z.el.contains(el)), d: null, vd: 0, ficha: el.parentElement,
      // En la matriz se dispersan en todas direcciones; en una columna, solo de lado
      x: (n % 2 ? 1 : -1) * (50 + ((n * 67) % 120)), y: 40 + ((n * 83) % 170), r: (n % 3 === 1 ? 1 : -1) * (4 + ((n * 5) % 7)),
      lado: 24 + ((n * 41) % 60), giro: 0.6 + ((n * 5) % 7) * 0.15,
    };
  });

  function paso(dt) {
    let sigue = false;
    const enMatriz = innerWidth >= 640;
    for (const z of zonas) z.arriba = z.el.getBoundingClientRect().top / innerHeight;
    // Primero se leen todas las posiciones y después se mueve
    const altos = enMatriz ? null : piezas.map((o) => o.ficha.getBoundingClientRect().top);
    piezas.forEach((o, i) => {
      let meta;
      if (o.ficha.classList.contains("abierto")) meta = 0; // abierta = siempre recta
      else if (enMatriz) meta = limitar((o.zona.arriba - o.zona.fin - o.n * o.zona.demora) / o.zona.tramo, 0, 1);
      else meta = limitar((altos[i] / innerHeight - o.zona.finColumna) / (1.02 - o.zona.finColumna), 0, 1);
      if (o.d === null) o.d = meta + 1e-4;
      else if (o.d === meta && !o.vd) return; // ya está en su lugar
      resorte(o, "d", meta, 90, 18, dt);
      if (Math.abs(meta - o.d) > 0.0005 || Math.abs(o.vd) > 0.0005) sigue = true;
      else { o.d = meta; o.vd = 0; }
      const [x, y, r] = enMatriz ? [o.x * o.zona.fuerza, o.y * o.zona.fuerza, o.r] : [o.lado, 0, o.giro];
      o.el.style.transform = o.d ? `translate(${(o.d * x).toFixed(2)}px, ${(o.d * y).toFixed(2)}px) rotate(${(o.d * r).toFixed(3)}deg)` : "";
    });
    return sigue;
  }
  const despertar = () => Bucle.activar(paso);
  addEventListener("scroll", despertar, { passive: true });
  addEventListener("resize", despertar);
  despertar();
}
