/* Punto de partida: pone los textos de datos.js y enciende cada efecto. */
document.getElementById("nombre-texto").textContent = DATOS.nombre.join(" ");
document.getElementById("puesto").textContent = DATOS.puesto;
document.getElementById("portada-texto").textContent = DATOS.portada;
document.getElementById("portada-enlaces").append(...DATOS.enlaces.map(crearEnlace));

iniciarHerramientas(iniciarProyectos());
iniciarNombre();
iniciarCamino();
iniciarOrdenScroll();
iniciarEnlaces();
