/* MATRIZ: cuando una ficha se abre o se cierra, cada pieza viaja de su lugar
   anterior al nuevo en vez de saltar.
   Para que sea fluido, todo se calcula una sola vez al hacer clic y el viaje
   usa solo "transform" y "opacity": los mueve la tarjeta gráfica, sin
   redibujar la página en cada cuadro. */
const Matriz = (() => {
  const DURACION = 620;
  // Curva de un resorte sin rebote: arranca rápido y frena suave
  const curva = (() => {
    const w = 7.5, f = (t) => 1 - (1 + w * t) * Math.exp(-w * t), puntos = [];
    for (let i = 0; i <= 24; i++) puntos.push((f(i / 24) / f(1)).toFixed(4));
    const texto = `linear(${puntos.join(", ")})`;
    return CSS.supports("transition-timing-function", texto) ? texto : "cubic-bezier(.2, .8, .2, 1)";
  })();
  let enCurso = [];

  // Lugar en la pantalla y tamaño de letra, tal como se ven en este momento
  const medir = (el) => {
    if (!el.offsetWidth) return null;
    const r = el.getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height, letra: (parseFloat(getComputedStyle(el).fontSize) * r.width) / el.offsetWidth };
  };
  const animar = (el, cuadros, opciones) => {
    enCurso.push(el.animate(cuadros, { duration: DURACION, easing: curva, fill: "backwards", ...opciones }));
  };

  return {
    DURACION,
    /* cambiar(): hace el cambio de orden
       cajas: se estiran de un tamaño a otro (solo color liso, para no deformar texto)
       textos: viajan y ajustan su letra; dibujos: viajan sin deformarse
       aparecen: vuelven a verse; ancla: ficha que no debe saltar en la pantalla;
       minimo: lo más arriba que puede quedar esa ficha */
    reorganizar({ cambiar, cajas, textos, dibujos, aparecen, ancla, minimo }) {
      const leer = (lista) => lista.map(medir);
      const antes = QUIETO ? null : [leer(cajas), leer(textos), leer(dibujos)];
      const alto = ancla ? ancla.getBoundingClientRect().top : 0;
      enCurso.forEach((a) => a.cancel());
      enCurso = [];

      cambiar();
      if (ancla) scrollBy(0, ancla.getBoundingClientRect().top - Math.max(alto, minimo));
      if (QUIETO) return;

      // Primero se mide todo y recién después se anima: un solo cálculo de posiciones
      const ahora = [leer(cajas), leer(textos), leer(dibujos)];
      cajas.forEach((el, i) => {
        const a = antes[0][i], b = ahora[0][i];
        if (a && b) animar(el, { transform: [`translate(${a.x - b.x}px, ${a.y - b.y}px) scale(${a.w / b.w}, ${a.h / b.h})`, "none"] });
      });
      textos.forEach((el, i) => {
        const a = antes[1][i], b = ahora[1][i];
        if (!a || !b) return;
        animar(el, { transform: [`translate(${a.x - b.x}px, ${a.y - b.y}px) scale(${a.letra / b.letra})`, "none"] });
        // Si cambia la cantidad de líneas, un fundido breve disimula el corte (nunca queda en blanco)
        if (Math.abs(a.h / a.letra - b.h / b.letra) > 0.6) animar(el, { opacity: [0.3, 1] }, { duration: 240, easing: "ease-out" });
      });
      dibujos.forEach((el, i) => {
        const a = antes[2][i], b = ahora[2][i];
        if (!b) return;
        if (!a) return animar(el, { transform: ["scale(.7)", "none"], opacity: [0, 1] });
        const s = Math.min(a.w / b.w, a.h / b.h); // misma proporción a lo ancho y a lo alto
        animar(el, { transform: [`translate(${a.x + a.w / 2 - b.x - (b.w * s) / 2}px, ${a.y + a.h / 2 - b.y - (b.h * s) / 2}px) scale(${s})`, "none"] });
      });
      aparecen.forEach((el, i) => {
        const lado = i % 2 ? 1 : -1;
        animar(el, { transform: [`translate(${lado * 50}px, ${40 - i * 12}px) rotate(${lado * 4}deg)`, "none"], opacity: [0, 1] }, { delay: 60 + i * 35 });
      });
    },
  };
})();
