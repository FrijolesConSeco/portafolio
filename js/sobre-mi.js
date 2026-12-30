/* SOBRE MÍ Y CONTACTO (sobre-mi.html): las palabras llegan desordenadas y forman el texto. */
(() => {
  const { texto, listas } = DATOS.sobreMi, { correo } = DATOS.contacto;
  const crear = (etiqueta, contenido) => {
    const el = document.createElement(etiqueta);
    if (contenido) el.textContent = contenido;
    return el;
  };

  let n = 0;
  document.getElementById("sobre-mi-texto").append(...texto.map((parrafo) => {
    const p = crear("p");
    for (const palabra of parrafo.split(" ")) {
      const span = crear("span", palabra);
      span.className = "palabra";
      span.style.setProperty("--n", n);
      span.style.setProperty("--dx", (n % 2 ? -1 : 1) * (14 + ((n * 37) % 60)) + "px");
      span.style.setProperty("--dy", 12 + ((n * 53) % 60) + "px");
      span.style.setProperty("--dr", (n % 3 === 1 ? 1 : -1) * (4 + ((n * 5) % 14)) + "deg");
      p.append(span, " ");
      n++;
    }
    return p;
  }));

  document.getElementById("listas").append(...listas.map(([titulo, lineas]) => {
    const div = crear("div"), ul = crear("ul");
    ul.setAttribute("role", "list");
    ul.append(...lineas.map((linea) => crear("li", linea)));
    div.append(crear("h2", titulo), ul);
    return div;
  }));

  document.getElementById("contacto-texto").textContent = DATOS.contacto.texto;
  const enlace = document.getElementById("correo");
  enlace.href = "mailto:" + correo;
  enlace.textContent = correo;
  document.getElementById("contacto-enlaces").append(...DATOS.enlaces.filter(([, url]) => !url.startsWith("mailto:")).map(crearEnlace));

  const copiar = document.getElementById("copiar"), aviso = document.getElementById("copiar-aviso");
  let espera;
  copiar.addEventListener("click", async () => {
    let mensaje = "Correo copiado";
    try { await navigator.clipboard.writeText(correo); } catch { mensaje = "No se pudo copiar"; }
    copiar.textContent = aviso.textContent = mensaje;
    clearTimeout(espera);
    espera = setTimeout(() => { copiar.textContent = "Copiar correo"; aviso.textContent = ""; }, 2500);
  });

  iniciarEnlaces(true);
  LLEGADA.terminar(document.fonts.ready);
})();
