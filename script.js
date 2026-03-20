const submitFunction = (event) => {
    event.preventDefault(); // Que se prevenga la actualizacion de la web
    if (!validarFormulario()) {
        event.preventDefault(); // Si el formulario no es valido, se previene el envio del formulario
    }else {
    event.preventDefault(); 
    alert(
        'Los datos enviados son: \n' +
        'Nombre: ' + document.getElementById('nombre').value + '\n' +
        'Apellido: ' + document.getElementById('apellido').value + '\n' +
        'Email: ' + document.getElementById('email').value + '\n' +
        'Edad: ' + document.getElementById('edad').value + '\n' +
        'Actividad: ' + document.getElementById('actividad').value + '\n' +
        'Nivel de estudios: ' + document.getElementById('nivelEstudios').value
    );
    }
}

document.getElementById('formulario').addEventListener('submit', submitFunction); //Escucha el envio del formulario

function validarFormulario() {
   //Validacion de los campos de texto
    const camposTexto = document.querySelectorAll('input[type="text"]');
    let validacionCorrecta = true;
    camposTexto.forEach(campo => {
        let errorCampo = document.getElementById(`error${campo.id.charAt(0).toUpperCase() + campo.id.slice(1)}`);
        if (campo.value.length == '') {
            mostrarError(errorCampo, 'Este campo es obligatorio');
            validacionCorrecta = false;
        } else if (campo.value.length > 0 && campo.value.length < 3) {
            mostrarError(errorCampo, 'Este campo debe tener al menos 3 caracteres');
            validacionCorrecta = false;
        } else {
            ocultarError(errorCampo);
        }  
    })
    // Validacion del campo email
    const email = document.getElementById('email');
    let errorEmail = document.getElementById('errorEmail');
    if(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { // Expresion regular para validar el formato del email
        ocultarError(errorEmail);
    } else {
        mostrarError(errorEmail, 'Ingrese un email válido');
        validacionCorrecta = false;
    }
    //Validacion del campo edad
    const edad = document.getElementById('edad');
    let errorEdad = document.getElementById('errorEdad');
    if (edad.value < 18) {
        mostrarError(errorEdad, 'Debes ser mayor de edad (18 años) para registrarte');
        validacionCorrecta = false;
    } else {
        ocultarError(errorEdad);
    }
    // Validacion de la actividad
    const actividad = document.getElementById('actividad');
    let errorActividad = document.getElementById('errorActividad');
    if (actividad.value == '') {
        mostrarError(errorActividad, 'Por favor, selecciona una actividad');
        validacionCorrecta = false;
    } else {
        ocultarError(errorActividad);
    }
    // Validacion del nivel de estudios
    const nivelEstudios = document.getElementById('nivelEstudios');
    let errorNivelEstudios = document.getElementById('errorNivelEstudios');
    if (nivelEstudios.value == '') {
        mostrarError(errorNivelEstudios, 'Por favor, selecciona tu nivel de estudios');
        validacionCorrecta = false;
    } else {
        ocultarError(errorNivelEstudios);
    }
    //Validar terminos y condiciones
    const terminos = document.getElementById('terminos');
    let errorTerminos = document.getElementById('errorTerminos');
    if (!terminos.checked) {
        mostrarError(errorTerminos, 'Debes aceptar los términos y condiciones para registrarte');
        validacionCorrecta = false;
    } else {
        ocultarError(errorTerminos);
    }
    return validacionCorrecta; // Informa si el formulario es valido
}
const mostrarError = (elemento, mensaje) => {
    elemento.textContent = mensaje;
    elemento.style.display = 'block';
}
const ocultarError = (elemento) => {
    elemento.textContent = " ";
    elemento.style.display = 'none';
}