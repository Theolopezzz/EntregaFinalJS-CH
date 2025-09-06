let contEntradas = document.getElementById("contenedor-entradas");
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
let toastNombre = "";

function obtenerEntradas() {
  fetch("./db/data.json")
    .then((response) => response.json())
    .then((data) => {
      renderEntradas(data);
    })
    .catch((err) => console.error("Error al cargar las entradas:", err));
}

function renderEntradas(entradas) {
  entradas.forEach((entrada) => {
    const div = document.createElement("div");
    div.innerHTML = `<h3>${entrada.nombre}</h3>
                     <img src="${entrada.imagen}" alt="${entrada.nombre}">
                     <h4>${entrada.descripcion}</h4>
                     <p>Precio: $${entrada.precio}</p>
                     <button class="agregar-entrada" id="${entrada.id}">Agregar al carrito</button>`;
    contEntradas.appendChild(div);
  });
  agregarAlCarrito(entradas);
}

obtenerEntradas();

function agregarAlCarrito(entradas) {
  document.querySelectorAll(".agregar-entrada").forEach((boton) => {
    boton.onclick = (e) => {
      try {
        const id = e.currentTarget.id;
        const entradaSeleccionada = entradas.find(
          (entrada) => entrada.id == id
        );
        toastNombre = entradaSeleccionada.nombre;
        const enCarrito = carrito.find(
          (entrada) => entrada.id === entradaSeleccionada.id
        );
        if (enCarrito) {
          enCarrito.cantidad++;
        } else {
          carrito.push({ ...entradaSeleccionada, cantidad: 1 });
        }
        localStorage.setItem("carrito", JSON.stringify(carrito));
        console.log(carrito);
      } catch (err) {
        console.error("Error al agregar al carrito:", err);
      } finally {
        Toastify({
          text: toastNombre + " agregado al carrito",
          duration: 2000,
          gravity: "top",
          position: "right",
          offset: { x: 150, y: 0 },
          style: {
            background: "linear-gradient(to right, #1d1d1dff, #424242ff)",
          },
        }).showToast();
      }
    };
  });
}
