var nombreInput, dniInput, fechaInput;

document.getElementById('formCurso').addEventListener('submit', function(event) {
    event.preventDefault(); // Frenamos el envío


    document.getElementById('errorNombre').innerHTML = "";
    document.getElementById('errorDni').innerHTML = "";
    document.getElementById('errorFecha').innerHTML = "";
    document.getElementById('mensajeExito').innerHTML = "";
    document.getElementById('mensajeExito').style.display = "none";

    nombreInput = document.getElementById('nombre').value;
    dniInput = document.getElementById('dni').value;
    fechaInput = document.getElementById('fechaNac').value;


    var nOk = validarNombre();
    var dOk = validarDni();
    var eOk = validarEdad();

    if (nOk == true && dOk == true && eOk == true) {
        document.getElementById('mensajeExito').innerHTML = "¡Inscripción exitosa!";
        document.getElementById('mensajeExito').style.display = "block";
    }
});


function validarNombre() {
    if (nombreInput == "" || nombreInput.length < 3) {
        document.getElementById('errorNombre').innerHTML = "Nombre inválido o muy corto.";
        return false;
    }
    
    
    for (var i = 0; i < nombreInput.length; i++) {
        var caracter = nombreInput[i];
        if (caracter >= '0' && caracter <= '9') {
            document.getElementById('errorNombre').innerHTML = "El nombre no puede tener números.";
            return false;
        }
    }
    return true;
}

function validarDni() {
    if (dniInput == "") {
        document.getElementById('errorDni').innerHTML = "DNI requerido.";
        return false;
    }
    if (isNaN(dniInput)) {
        document.getElementById('errorDni').innerHTML = "Deben ser solo números.";
        return false;
    }
    if (dniInput.length != 8) {
        document.getElementById('errorDni').innerHTML = "Debe tener 8 dígitos.";
        return false;
    }
    return true;
}


function validarEdad() {
    if (fechaInput == "") {
        document.getElementById('errorFecha').innerHTML = "Fecha requerida.";
        return false;
    }


    var fechaNac = new Date(fechaInput);
    var hoy = new Date();

    var calculoEdad = hoy.getFullYear() - fechaNac.getFullYear();

    if (calculoEdad < 18) {
        document.getElementById('errorFecha').innerHTML = "Menor de 18 años.";
        return false;
    }
    return true;
}

document.getElementById('btnIniciarPreguntas').addEventListener('click', function() {

    var res1 = prompt("¿Cuál es tu nacionalidad?");
    var res2 = prompt("¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)");
    var res3 = prompt("¿Por qué elegiste esta carrera?");


    if (res1 == null || res1 == "") { res1 = "No respondió"; }
    if (res2 == null || res2 == "") { res2 = "No respondió"; }
    if (res3 == null || res3 == "") { res3 = "No respondió"; }

    var textoFinal = "Pregunta 1: " + res1 + "<br>" + "Pregunta 2: " + res2 + "<br>" + "Pregunta 3: " + res3;

    // Lo metemos directo en el DOM
    document.getElementById('contenedorRespuestas').innerHTML = textoFinal;
    document.getElementById('contenedorRespuestas').style.display = "block";
});