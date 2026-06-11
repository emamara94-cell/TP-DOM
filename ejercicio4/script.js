const nombre = document.getElementById("nombre");
const preview = document.getElementById("preview");

nombre.addEventListener("input", () =>{
    if (nombre.value === ""){
       preview.textContent = "Escribe tu nombre arriba";
    }
    else{
         preview.textContent = `hola, ${nombre.value}`;
        
    }

})