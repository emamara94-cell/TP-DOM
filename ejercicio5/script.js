const nombre = document.getElementById("nombreInvitado");
const boton = document.getElementById("btnAgregar");
const aviso = document.getElementById("aviso");
const lista = document.getElementById("listaInvitados");

boton.addEventListener("click", ()=> {
    if (nombre.value === ""){
        aviso.textContent = "Necesitas completar este campo.";
        return;
    }

    aviso.textContent = "";

    const li = document.createElement("li");

    li.textContent = nombre.value + "";

    const btnQuitar = document.createElement("button");
    btnQuitar.textContent = "Quitar";

    
    btnQuitar.addEventListener("click", () => {
        li.remove();

    })

    li.appendChild(btnQuitar);
    lista.appendChild(li);

    nombre.value = "";


})





