let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
const totalIndex = document.getElementById("total");
const vaciarCarrito = document.getElementById("vaciar");

let carritoCont = document.getElementById("contenedor-carrito");

function renderCarrito(entradasCarrito) {
  try {
    carritoCont.innerHTML = "";
    totalIndex.textContent = "0";
    if (entradasCarrito.length === 0) {
      carritoCont.innerHTML = "<h2>El carrito está vacío</h2>";
    } else {
      entradasCarrito.forEach((entrada) => {
        const div = document.createElement("div");
        div.innerHTML = `<h3>${entrada.nombre}</h3>
                        <p>Unidad: $${entrada.precio}</p>
                        <button class="btn-mas" id="${entrada.id}">+</button>
                        <p> X${entrada.cantidad} </p>
                        <button class="btn-menos" id="${entrada.id}">-</button>`;
        if (entrada.cantidad > 1) {
          div.innerHTML += `<p>Total x${entrada.cantidad} ${entrada.nombre}: $${entrada.precio * entrada.cantidad
            }</p>`;
        }
        carritoCont.appendChild(div);
      });
      sumarRestarEntrada();
      const total = carrito.reduce(
        (acc, entrada) => acc + entrada.precio * entrada.cantidad,
        0
      );
      totalIndex.textContent = total;
    }
  } catch (err) {
    console.error("Error al renderizar el carrito:", err);
  }
}

vaciarCarrito.onclick = () => {
  Swal.fire({
    title: "¿Seguro que quieres vaciar el carrito?",
    text: "Se eliminaran todas las entradas",
    background: "#000000ff",
    showDenyButton: true,
    confirmButtonText: "Si, vaciar",
    denyButtonText: `Cancelar`,
  }).then((result) => {
    if (result.isConfirmed) {
      Swal.fire("Carrito Vacio", "", "success");
      carrito = [];
      localStorage.setItem("carrito", JSON.stringify(carrito));
      carritoCont.innerHTML = "";
      renderCarrito(carrito);
    }
  });
};

function sumarRestarEntrada() {
  document.querySelectorAll(".btn-menos").forEach((boton) => {
    boton.onclick = (e) => {
      const id = parseInt(e.currentTarget.id);
      const entradaSeleccionada = carrito.find((entrada) => entrada.id == id);
      if (entradaSeleccionada.cantidad > 1) {
        entradaSeleccionada.cantidad--;
      } else {
        carrito = carrito.filter((entrada) => entrada.id !== id);
      }
      localStorage.setItem("carrito", JSON.stringify(carrito));
      carritoCont.innerHTML = "";
      renderCarrito(carrito);
    };
  });
  document.querySelectorAll(".btn-mas").forEach((boton) => {
    boton.onclick = (e) => {
      const id = parseInt(e.currentTarget.id);
      const entradaSeleccionada = carrito.find((entrada) => entrada.id == id);
      entradaSeleccionada.cantidad++;
      localStorage.setItem("carrito", JSON.stringify(carrito));
      carritoCont.innerHTML = "";
      renderCarrito(carrito);
    };
  });
}
renderCarrito(carrito);

document.getElementById("comprar").onclick = () => {
  if (carrito.length === 0) {
    Swal.fire({
      icon: "error",
      title: "Tu carrito está vacío",
      text: "Agrega entradas para poder finalizar la compra",
      footer: '<a href="../index.html">Selecciona entradas aqui</a>',
    });
  } else {
    window.location.href = "./finalizar.html";
  }
};
document.getElementById("volver").onclick = () => {
  window.location.href = "../index.html";
};
