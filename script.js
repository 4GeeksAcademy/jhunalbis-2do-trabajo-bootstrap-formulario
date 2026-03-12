//Seleccionamos el formulario y la alerta por sus IDs
const form = document.getElementById("payment-form");
const alertError = document.getElementById("main-alert");

//Escuchamos cuando el usuario haga clic en el botón "Send" (submit)
form.addEventListener("submit", function (event) {
  
  //Revisamos si el formulario NO es válido según los 'required' de HTML
  if (!form.checkValidity()) {
    // Si hay errores:
    event.preventDefault(); // Evita que la página se recargue
    event.stopPropagation(); // Detiene la propagación del evento
    
    alertError.classList.remove("d-none"); // Quitamos 'd-none' para mostrar la alerta roja
  } else {
    // Si todo está correcto:
    alertError.classList.add("d-none"); // Nos aseguramos de ocultar la alerta
    alert("¡Formulario enviado con éxito!"); 
  }

  // clase de Bootstrap para que los campos se pongan rojos o verdes
  form.classList.add("was-validated");
}, false);