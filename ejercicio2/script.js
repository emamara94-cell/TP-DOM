const cuadrado = document.getElementById("cuadrado");
const botonRojo = document.getElementById("btnRojo");
const botonAmarillo = document.getElementById("btnAmarillo");
const botonVerde = document.getElementById("btnVerde");

botonRojo.addEventListener("click", () => {
    cuadrado.style.backgroundColor = "red";
})

botonAmarillo.addEventListener("click", () => {
    cuadrado.style.backgroundColor = "yellow";
})

botonVerde.addEventListener("click", () => {
    cuadrado.style.backgroundColor = "green";
})