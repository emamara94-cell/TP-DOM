let titulo = document.getElementById("titulo");
let boton = document.getElementById("btn");

boton.addEventListener("click", ()=> {
    titulo.style.color = "red";
    titulo.textContent = "¡Bienvenido a DOM!";
    
})