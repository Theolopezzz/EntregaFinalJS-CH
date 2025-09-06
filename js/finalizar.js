const finalizarBtn = document.getElementById("finalizar");
const resumenCompra = document.getElementById("resumen-compra");
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

finalizarBtn.onclick = () => {
    resumenCompra.innerHTML = "";
    try {
        const nombre = document.getElementById("nombre").value.trim();
        const direccion = document.getElementById("direccion").value.trim();
        const email = document.getElementById("email").value.trim();
        const pago = document.getElementById("metodo-pago").value;
        if (nombre === "" || direccion === "" || email === "") {
            Swal.fire({
                icon: "warning",
                title: "Completa todos los campos",
                background: "#1b1b1b",
            });
        } else if (carrito.length === 0) {
            Swal.fire({
                icon: "error",
                title: "Tu carrito está vacío",
                text: "Agrega entradas para poder finalizar la compra",
                footer: '<a href="../index.html">Selecciona entradas aqui</a>',
            });
        } else {
            const div = document.createElement("div");
            div.innerHTML = `<h2> Resumen de la compra </h2>
            <h3> ¡Gracias por su compra! </h3>
            <p> Compra a nombre de ${nombre} </p>
            <p> Se enviara a: ${direccion} </p>
            <p> Confirmación enviada a: ${email} </p>
            <p> Abona con ${pago} </p>`;
            carrito.forEach((entrada) => {
                div.innerHTML += `<p> ${entrada.nombre} x${entrada.cantidad} <span>$${entrada.precio * entrada.cantidad
                    }<span></p>`;
            });
            div.innerHTML += `<h3> Total final: <span>$${carrito.reduce(
                (acc, entrada) => acc + entrada.precio * entrada.cantidad,
                0
            )}<span> </h3>`;
            resumenCompra.appendChild(div);
            window.scrollTo({
                top: document.body.scrollHeight,
                behavior: "smooth",
            });
            carrito = [];
            localStorage.setItem("carrito", JSON.stringify(carrito));
        }
    } catch (err) {
        console.error("Error al finalizar la compra:", err);
    }
};
document.getElementById("volver").onclick = () => {
    window.location.href = "./carrito.html";
};
