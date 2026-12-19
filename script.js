const boton = document.getElementById("btnCambiar");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", function () {

    mensaje.textContent =
    "Ahora mi sitio web es dinamico!";

    mensaje.style.color = "blue";
});