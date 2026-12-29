/* FIGURAS: una animación abstracta por proyecto, para los que no tienen captura.
   Todas pasan del desorden al orden. No representan resultados reales.
   Cada una recibe: c (lienzo), w y h (tamaño), o (orden, de 0 a 1). */
const Figuras = (() => {
  const TINTA = "#33200f", CLARO = "#fff9e6";
  // Azar fijo: siempre da lo mismo para el mismo número
  const semilla = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const entre = (a, b, t) => a + (b - a) * t;
  const suave = (t) => { t = limitar(t, 0, 1); return t * t * (3 - 2 * t); };
  const turno = (o, i, n) => suave(o * 1.6 - (i / n) * 0.6); // cada pieza arranca un poco después

  function bloque(c, x, y, w, h, giro, color) {
    c.save();
    c.translate(x + w / 2, y + h / 2);
    c.rotate(giro);
    c.fillStyle = color;
    c.fillRect(-w / 2, -h / 2, w, h);
    c.restore();
  }
  function punto(c, x, y, r, color) { c.fillStyle = color; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  function linea(c, x1, y1, x2, y2) { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }

  const dibujos = {
    // Registros sueltos que se apilan en barras
    barras(c, w, h, o) {
      const alturas = [3, 5, 4, 7, 6, 8], an = w * 0.095, al = h * 0.066;
      let k = 0;
      alturas.forEach((n, i) => {
        for (let j = 0; j < n; j++, k++) {
          const t = turno(o, i, 6);
          bloque(c,
            entre(semilla(k) * w * 0.86, w * 0.12 + i * w * 0.133, t),
            entre(semilla(k + 50) * h * 0.86, h * 0.84 - j * h * 0.092, t),
            an, al, (1 - t) * (semilla(k + 90) - 0.5) * 3, k % 9 === 4 ? CLARO : TINTA);
        }
      });
    },
    // Una nube mezclada que se separa en dos grupos
    riesgo(c, w, h, o) {
      for (let i = 0; i < 64; i++) {
        const grupo = i % 4 === 0, t = turno(o, i % 8, 8);
        const a = semilla(i + 7) * 6.28, r = Math.sqrt(semilla(i + 31)) * h * (grupo ? 0.17 : 0.27);
        punto(c,
          entre(w * (0.12 + semilla(i) * 0.76), w * (grupo ? 0.79 : 0.34) + Math.cos(a) * r, t),
          entre(h * (0.12 + semilla(i + 99) * 0.76), h * (grupo ? 0.36 : 0.54) + Math.sin(a) * r, t),
          h * 0.024, grupo ? CLARO : TINTA);
      }
      c.strokeStyle = TINTA; c.lineWidth = 2;
      const t = suave(o * 2 - 1);
      if (t > 0) linea(c, w * 0.67, h * 0.08, entre(w * 0.67, w * 0.6, t), entre(h * 0.08, h * 0.92, t));
    },
    // Puntos dispersos que se acomodan alrededor de la curva logística
    curva(c, w, h, o) {
      const y = (u) => h * (0.84 - 0.68 / (1 + Math.exp(-(u - 0.5) * 11)));
      for (let i = 0; i < 30; i++) {
        const u = i / 29, arriba = semilla(i + 5) < 1 / (1 + Math.exp(-(u - 0.5) * 11)), t = turno(o, i, 30);
        punto(c,
          entre(w * (0.1 + semilla(i) * 0.8), w * (0.1 + u * 0.8), t),
          entre(h * (0.1 + semilla(i + 40) * 0.8), h * (arriba ? 0.16 : 0.84), t),
          h * 0.024, arriba ? CLARO : TINTA);
      }
      c.strokeStyle = TINTA; c.lineWidth = 5; c.lineCap = "round"; c.beginPath();
      const fin = suave(o * 1.4 - 0.4);
      for (let u = 0; u <= fin; u += 0.01) c.lineTo(w * (0.1 + u * 0.8), y(u));
      c.stroke();
    },
    // Árboles torcidos que se enderezan; cada uno termina en un voto
    bosque(c, w, h, o) {
      c.strokeStyle = TINTA; c.lineCap = "round";
      const rama = (x, y, largo, ang, nivel, id, t) => {
        const a = ang + (1 - t) * (semilla(id) - 0.5) * 2.4;
        const x2 = x + Math.sin(a) * largo, y2 = y - Math.cos(a) * largo;
        c.lineWidth = nivel * 1.7; linea(c, x, y, x2, y2);
        if (nivel === 1) return punto(c, x2, y2, h * 0.019, id % 3 ? TINTA : CLARO);
        rama(x2, y2, largo * 0.72, ang - 0.42, nivel - 1, id * 2, t);
        rama(x2, y2, largo * 0.72, ang + 0.42, nivel - 1, id * 2 + 1, t);
      };
      for (let i = 0; i < 3; i++) rama(w * (0.2 + i * 0.3), h * 0.9, h * 0.26, 0, 4, i * 40 + 1, turno(o, i, 3));
    },
    // Una tabla grande se divide en tres tablas relacionadas
    tablas(c, w, h, o) {
      const destino = [[0.08, 0.1], [0.62, 0.1], [0.35, 0.56]], t = suave(o), an = w * 0.3, fila = h * 0.075;
      const pos = destino.map(([x, y], i) => [entre(w * 0.35, w * x, t), entre(h * (0.12 + i * 0.25), h * y, t)]);
      c.strokeStyle = TINTA; c.lineWidth = 2.5;
      if (t > 0.05) for (const i of [0, 1]) {
        const x = pos[i][0] + an / 2, yb = pos[2][1] + fila * 1.5;
        c.beginPath(); c.moveTo(x, pos[i][1] + fila * 4); c.lineTo(x, yb); c.lineTo(pos[2][0] + (i ? an : 0), yb); c.stroke();
      }
      pos.forEach(([x, y], i) => {
        for (let f = 0; f < 4; f++) {
          const d = (1 - t) * (semilla(i * 4 + f) - 0.5) * w * 0.22;
          bloque(c, x + d, y + f * fila * 1.08, an, fila * 0.92, 0, f ? CLARO : TINTA);
          if (f) bloque(c, x + d + an * 0.06, y + f * fila * 1.08 + fila * 0.36, an * entre(0.75, 0.3 + semilla(i + f) * 0.4, t), fila * 0.2, 0, TINTA);
        }
      });
    },
    // Los cinco módulos se conectan con el centro
    modulos(c, w, h, o) {
      const nombres = ["SD", "MM", "FI", "CO", "PP"], lado = h * 0.21, cx = w / 2, cy = h * 0.52;
      const pos = nombres.map((_, i) => {
        const t = turno(o, i, 5), a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        return [entre(w * (0.12 + semilla(i + 3) * 0.76), cx + Math.cos(a) * w * 0.31, t), entre(h * (0.15 + semilla(i + 21) * 0.7), cy + Math.sin(a) * h * 0.36, t), t];
      });
      c.strokeStyle = TINTA; c.lineWidth = 3;
      pos.forEach(([x, y, t]) => { const u = suave(t * 2 - 1); if (u > 0) linea(c, x, y, entre(x, cx, u), entre(y, cy, u)); });
      bloque(c, cx - lado * 0.3, cy - lado * 0.3, lado * 0.6, lado * 0.6, Math.PI / 4 * suave(o), CLARO);
      c.font = `700 ${lado * 0.42}px "Bricolage Grotesque", sans-serif`; c.textAlign = "center"; c.textBaseline = "middle";
      pos.forEach(([x, y, t], i) => {
        c.save(); c.translate(x, y); c.rotate((1 - t) * (semilla(i + 60) - 0.5) * 1.6);
        c.fillStyle = TINTA; c.fillRect(-lado / 2, -lado / 2, lado, lado);
        c.fillStyle = CLARO; c.fillText(nombres[i], 0, lado * 0.03); c.restore();
      });
    },
  };

  // Ciclo: se ordena, se queda un rato en orden y vuelve a empezar
  function orden(ms) {
    if (QUIETO) return 1;
    const t = (ms / 1000) % 6;
    return t < 2 ? suave(t / 2) : t < 5 ? 1 : 1 - suave(t - 5);
  }

  return {
    // Milisegundos que el dibujo seguirá quieto (0 si se está moviendo)
    pausa(ms) {
      const t = ms % 6000;
      return t >= 2000 && t < 5000 ? 5000 - t : 0;
    },
    // Crea la imagen de un proyecto: la captura si existe; si no, un lienzo
    crear(proyecto) {
      if (proyecto.captura) {
        const img = new Image();
        img.src = proyecto.captura;
        img.alt = proyecto.capturaAlt || "Captura del proyecto " + proyecto.titulo;
        return img;
      }
      const lienzo = document.createElement("canvas");
      lienzo.setAttribute("aria-hidden", "true");
      return lienzo;
    },
    // Solo dibuja si algo cambió: en la pausa del ciclo no gasta nada
    pintar(elemento, proyecto, ms) {
      if (elemento.tagName !== "CANVAS" || !dibujos[proyecto.figura]) return;
      const w = elemento.clientWidth, h = elemento.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2);
      const o = orden(ms), estado = `${w} ${h} ${dpr} ${o}`;
      if (!w || elemento.estado === estado) return;
      elemento.estado = estado;
      if (elemento.width !== Math.round(w * dpr)) { elemento.width = Math.round(w * dpr); elemento.height = Math.round(h * dpr); }
      const c = elemento.getContext("2d");
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, w, h); // el naranja lo pone .vista-fondo
      const alto = Math.min(h, w * 0.67); // en un espacio alto, el dibujo se centra sin estirarse
      c.translate(0, (h - alto) / 2);
      dibujos[proyecto.figura](c, w, alto, o);
    },
  };
})();
