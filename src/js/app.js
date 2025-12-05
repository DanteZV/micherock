document.addEventListener("DOMContentLoaded", function () {
  crearGaleria();
  iniciarApp();
});

function iniciarApp() {
  const hamburguerMenu = document.querySelector(".hamburguer-menu");
  hamburguerMenu.addEventListener("click", mostrarNavegacion);
}

function mostrarNavegacion() {
  const navegacion = document.querySelector(".navegacion-principal");
  navegacion.classList.toggle("mostrar");
}

function crearGaleria() {
  const galeria = document.querySelector(".galeria-imagenes");
  for (let i = 1; i <= 16; i++) {
    const imagen = document.createElement("img");
    imagen.src = `src/img/gallery/full/${i}.jpg`;
    imagen.alt = `Imagen ${i}`;

    //event handler
    imagen.onclick = function () {
      mostrarImagen(i);
    };

    galeria.appendChild(imagen);
  }
}
function mostrarImagen(i) {
  const imagen = document.createElement("img");
  imagen.src = `src/img/gallery/full/${i}.jpg`;
  imagen.alt = `Imagen ${i}`;

  //generar modal
  const modal = document.createElement("DIV");
  modal.classList.add("modal");
  modal.onclick = cerrarModal;
  modal.appendChild(imagen);

  //agregar al html

  const body = document.querySelector("body");
  body.appendChild(modal);
}

function cerrarModal() {
  const modal = document.querySelector(".modal");
  modal.classList.add("fade-out");

  setTimeout(() => {
    modal?.remove();
  }, 500);
}
