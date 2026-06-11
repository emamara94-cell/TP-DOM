const nombre = document.getElementById("nombre");
const profesion = document.getElementById("profesion");
const color = document.getElementById("color");
const boton = document.getElementById("generarTarjeta");
const aviso = document.getElementById("aviso");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", () => {
    const inpNombre = nombre.value.trim();
    const inpProfesion = profesion.value.trim();
    const inpColor = color.value.trim();

    if(inpNombre === "" || inpProfesion === ""){
        aviso.textContent = "Por favor ingrese sus datos.";
        return;
    }

    aviso.textContent = "";
    
    const tarjeta = document.createElement("div");

    const titulo = document.createElement("h3");
    titulo.textContent = inpNombre;

    const texto = document.createElement("p");
    texto.textContent = inpProfesion;

    const color1 = document.createElement("p");
    color1.textContent = inpColor;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar tarjeta";

    btnEliminar.addEventListener("click", () => {
        tarjeta.remove();
    })

    tarjeta.appendChild(titulo);
    tarjeta.appendChild(texto);
    tarjeta.appendChild(color1);
    tarjeta.appendChild(btnEliminar);

    resultado.appendChild(tarjeta);

    nombre.value= "";
    profesion.value= "",
    color.value= "";


})