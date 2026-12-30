/* LLEGADA: al entrar desde otra página directo a un apartado (index.html#proyectos),
   se ve el color de ese apartado hasta que todo está armado y en su sitio.
   Se carga en el <head> para actuar antes de que se pinte la página. */
const LLEGADA = (() => {
  const raiz = document.documentElement, destino = location.hash.slice(1);
  const [entrada] = performance.getEntriesByType("navigation");
  // Al recargar o volver atrás, el navegador ya recuerda la posición
  const activa = ["proyectos", "herramientas", "camino", "contacto"].includes(destino) && (!entrada || entrada.type === "navigate");
  const soltar = () => raiz.removeAttribute("data-llegada");
  let seguro;
  if (activa) {
    raiz.dataset.llegada = destino;
    seguro = setTimeout(soltar, 2500); // por si algo falla, la página nunca se queda oculta
  }
  return {
    // Espera a "listo" (una promesa), va al apartado y muestra la página
    async terminar(listo) {
      if (!activa) return;
      await Promise.race([listo, new Promise((r) => setTimeout(r, 1000))]);
      document.getElementById(destino).scrollIntoView({ behavior: "instant" });
      // Dos cuadros: el primero acomoda las piezas, el segundo ya las muestra
      requestAnimationFrame(() => requestAnimationFrame(() => {
        raiz.classList.add("llego-ya");
        clearTimeout(seguro);
        setTimeout(soltar, 260);
      }));
    },
  };
})();
