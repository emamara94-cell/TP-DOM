const tarjeta = document.getElementById("tarjeta");
const boton= document.getElementById("btnToggle");

boton.addEventListener("click", () => {
    tarjeta.classList.toggle("ocultar");
    if (tarjeta.classList.contains("ocultar")){
        tarjeta.textContent ="Mostrar";

    } else{
        tarjeta.textContent = "Ocultar";
    }
})