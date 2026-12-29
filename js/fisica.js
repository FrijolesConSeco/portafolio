/* Base común de los efectos: un solo bucle de animación y el resorte.
   El bucle se duerme cuando nada se mueve, para no gastar batería. */
const QUIETO = matchMedia("(prefers-reduced-motion: reduce)").matches;
const CON_MOUSE = matchMedia("(hover: hover) and (pointer: fine)").matches;

// Alto de la barra superior (--barra en estilos.css)
const BARRA = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;

const limitar = (x, min, max) => Math.max(min, Math.min(max, x));
const azar = (min, max) => min + Math.random() * (max - min);

const Bucle = {
  tareas: new Set(),
  id: 0,
  antes: 0,
  // tarea(dt, ahora) devuelve true mientras tenga algo que mover
  activar(tarea) {
    this.tareas.add(tarea);
    if (!this.id) {
      this.antes = performance.now();
      this.id = requestAnimationFrame((t) => this.cuadro(t));
    }
  },
  quitar(tarea) { this.tareas.delete(tarea); },
  cuadro(ahora) {
    const dt = limitar((ahora - this.antes) / 1000, 0.001, 0.032);
    this.antes = ahora;
    for (const tarea of [...this.tareas]) if (!tarea(dt, ahora)) this.tareas.delete(tarea);
    this.id = this.tareas.size ? requestAnimationFrame((t) => this.cuadro(t)) : 0;
  },
};

/* Mueve o[eje] hacia la meta como un resorte. La velocidad queda en o["v" + eje].
   Más fuerza = más rápido; más freno = menos rebote. */
function resorte(o, eje, meta, fuerza, freno, dt) {
  const v = "v" + eje;
  for (let i = 0; i < 2; i++) {
    o[v] = (o[v] || 0) + ((meta - o[eje]) * fuerza - (o[v] || 0) * freno) * (dt / 2);
    o[eje] += o[v] * (dt / 2);
  }
}
