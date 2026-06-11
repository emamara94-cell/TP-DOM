const usuarioLogin = document.getElementById("usuario");
const contraseñaLogin = document.getElementById("contraseña");
const botonLogin = document.getElementById("boton");
const mensajeLogin = document.getElementById("mensaje");

botonLogin.addEventListener("click", () =>  {
    if (usuarioLogin.value === "" && contraseñaLogin.value === ""){
        mensajeLogin.textContent = "Completa todos los campos.";
        mensajeLogin.style.color = "red";
    }
    else{
        if (usuarioLogin.value === "admin" && contraseñaLogin.value === "1234"){
            mensajeLogin.textContent = "¡Bienvenido Administrador!";
            mensajeLogin.style.color = "green";
        }
        else{
            mensajeLogin.textContent= "Credenciales incorrectas.";
            mensajeLogin.style.color = "red";
        }
    }
})