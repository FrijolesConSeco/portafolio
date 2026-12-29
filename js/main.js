/* Punto de partida: pone los textos de datos.js y enciende cada efecto. */
document.getElementById("nombre-texto").textContent = DATOS.nombre.join(" ");
document.getElementById("portada-texto").textContent = DATOS.portada;
document.getElementById("portada-enlaces").append(...DATOS.enlaces.map(crearEnlace));

// Certificados: el texto y la pila salen de la lista de datos.js
const instituciones = [...new Set(DATOS.certificados.map((c) => c.de))];
document.getElementById("certificados-texto").textContent =
  `Tengo ${DATOS.certificados.length} certificados de ${instituciones.slice(0, -1).join(", ")} y ${instituciones[instituciones.length - 1]}. ` +
  DATOS.idiomasTexto;
document.getElementById("pila").append(...DATOS.certificados.slice(0, 4).reverse().map((c) => {
  const img = new Image(640, 495);
  img.loading = "lazy";
  img.src = `img/certificados/${c.imagen}-mini.webp`;
  img.alt = "";
  return img;
}));

// Sobre mí: tiras que se ordenan con el scroll
document.getElementById("tiras").append(...DATOS.sobreMi.adelanto.map((texto, i) => {
  const li = document.createElement("li"), tira = document.createElement("span");
  tira.className = "tira";
  tira.textContent = texto;
  tira.dataset.orden = i;
  li.append(tira);
  return li;
}));

iniciarHerramientas(iniciarProyectos());
iniciarNombre();
iniciarCamino();
iniciarOrdenScroll();
iniciarEnlaces();
