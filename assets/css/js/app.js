// Arreglo inicial obligatorio - Fuente única de verdad (Prohibido modificar su estructura) [cite: 19, 55]
const personajes = [
  {
    id: 1,
    nombre: "A-Bomb",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/1-a-bomb.jpg",
  },
  {
    id: 2,
    nombre: "Abe Sapien",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/2-abe-sapien.jpg",
  },
  {
    id: 3,
    nombre: "Abin Sur",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/3-abin-sur.jpg",
  },
  {
    id: 4,
    nombre: "Abomination",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/4-abomination.jpg",
  },
  {
    id: 5,
    nombre: "Abraxas",
    imagen:
      "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/images/md/5-abraxas.jpg",
  },
];

// Referencias a los elementos del DOM
const contenedorCards = document.getElementById("contenedorCards");
const formularioHéroe = document.getElementById("formularioHéroe");
const nuevoNombreInput = document.getElementById("nuevoNombre");
const nuevaImagenInput = document.getElementById("nuevaImagen");
const inputBuscar = document.getElementById("inputBuscar");
const btnBuscar = document.getElementById("btnBuscar");

/**
 * 1. RENDERIZADO DE CARDS [cite: 38]
 * Muestra el arreglo que reciba por parámetro en el contenedor correspondiente.
 */
function renderizarCatalogo(listaPersonajes) {
  // Limpiamos el contenedor para evitar duplicados [cite: 42, 43]
  contenedorCards.innerHTML = "";

  // Si la lista está vacía, mostramos un aviso amigable
  if (listaPersonajes.length === 0) {
    contenedorCards.innerHTML = `<p class="text-muted text-center w-100">No se encontraron personajes.</p>`;
    return;
  }

  // Iteramos e inyectamos mediante template literals
  listaPersonajes.forEach((personaje) => {
    // USO DE DESESTRUCTURACIÓN (Requisito Obligatorio)
    const { id, nombre, imagen } = personaje;

    const cardHTML = `
            <div class="col">
                <div class="card h-100 shadow-sm border-0 card-custom">
                    <img src="${imagen}" class="card-img-top" alt="${nombre}">
                    <div class="card-body d-flex flex-column justify-content-between">
                        <h5 class="card-title text-center">${nombre}</h5>
                        <button class="btn btn-outline-danger btn-sm w-100 mt-2 btn-eliminar" data-id="${id}">
                            Eliminar
                        </button>
                    </div>
                </div>
            </div>
        `;
    contenedorCards.innerHTML += cardHTML;
  });
}

/**
 * 2. FORMULARIO PARA AGREGAR PERSONAJE [cite: 41]
 */
formularioHéroe.addEventListener("submit", function (event) {
  event.preventDefault(); // Evita que la página se recargue [cite: 42]

  const nombre = nuevoNombreInput.value.trim();
  const imagen = nuevaImagenInput.value.trim();

  if (nombre && imagen) {
    // Creamos el nuevo objeto con un ID basado en el timestamp actual para evitar colisiones
    const nuevoHéroe = {
      id: Date.now(),
      nombre: nombre,
      imagen: imagen,
    };

    // Mutamos el arreglo original (nuestra fuente de verdad) [cite: 42, 55]
    personajes.push(nuevoHéroe);

    // Volvemos a renderizar la lista completa [cite: 42]
    renderizarCatalogo(personajes);

    // Reseteamos los campos del formulario
    formularioHéroe.reset();
  }
});

/**
 * 3. ELIMINAR PERSONAJE [cite: 43]
 * Usamos delegación de eventos en el contenedor para escuchar los clicks de botones dinámicos[cite: 57].
 */
contenedorCards.addEventListener("click", function (event) {
  // Verificamos si el elemento clickeado es el botón de eliminar
  if (event.target.classList.contains("btn-eliminar")) {
    // Obtenemos el ID desde el atributo data-id (y lo convertimos a número)
    const idAEliminar = Number(event.target.dataset.id);

    // Buscamos el índice en nuestro arreglo original
    const indice = personajes.findIndex((p) => p.id === idAEliminar);

    if (indice !== -1) {
      // Removemos el personaje del arreglo [cite: 43]
      personajes.splice(indice, 1);

      // Volvemos a renderizar la lista actualizada [cite: 43]
      renderizarCatalogo(personajes);
    }
  }
});

/**
 * 4. FILTRO POR NOMBRE [cite: 44]
 */
btnBuscar.addEventListener("click", function () {
  const textoBusqueda = inputBuscar.value.toLowerCase().trim();

  // Filtramos sobre el arreglo original sin modificarlo directamente [cite: 44, 55]
  const personajesFiltrados = personajes.filter((personaje) =>
    personaje.nombre.toLowerCase().includes(textoBusqueda),
  );

  // Renderizamos únicamente los que coinciden con la búsqueda [cite: 44]
  renderizarCatalogo(personajesFiltrados);
});

// Inicialización: Renderizar las cards al cargar la página por primera vez [cite: 38]
document.addEventListener("DOMContentLoaded", () => {
  renderizarCatalogo(personajes);
});
