// 1. BUSCAMOS LOS ELEMENTOS DEL HTML
const formulario = document.getElementById("formulario");
const mensajeFormulario = document.getElementById("mensajeFormulario");
const listaRegistros = document.getElementById("listaRegistros");
const botonLimpiar = document.getElementById("botonLimpiar");

// 2. RECUPERAMOS LOS DATOS GUARDADOS EN EL NAVEGADOR
// Si todavía no existen datos, se utiliza una lista vacía.
let inscripciones =
    JSON.parse(localStorage.getItem("inscripcionesFundacion")) || [];

// 3. FUNCIÓN PARA GUARDAR LA LISTA EN LOCALSTORAGE
function guardarInscripciones() {
    localStorage.setItem(
        "inscripcionesFundacion",
        JSON.stringify(inscripciones)
    );
}

// 4. FUNCIÓN PARA MOSTRAR LAS INSCRIPCIONES
function mostrarInscripciones() {
    // Limpia el contenido antes de volver a crear la lista.
    listaRegistros.innerHTML = "";

    // Si no hay registros, mostramos un mensaje.
    if (inscripciones.length === 0) {
        listaRegistros.innerHTML =
            '<p class="sin-registros">Todavía no existen inscripciones.</p>';
        return;
    }

    // Recorremos cada inscripción de la lista.
    inscripciones.forEach(function (inscripcion, indice) {
        const tarjetaRegistro = document.createElement("div");
        tarjetaRegistro.className = "registro";

        tarjetaRegistro.innerHTML = `
            <div>
                <strong>${inscripcion.nombre}</strong>
                <span>${inscripcion.correo}</span>
            </div>

            <div>
                <strong>${inscripcion.actividad}</strong>
                <span>${inscripcion.mensaje || "Sin comentario adicional"}</span>
            </div>

            <button
                class="boton boton-peligro"
                onclick="eliminarInscripcion(${indice})"
                type="button"
            >
                Eliminar
            </button>
        `;

        listaRegistros.appendChild(tarjetaRegistro);
    });
}

// 5. FUNCIÓN PARA ELIMINAR UNA INSCRIPCIÓN
function eliminarInscripcion(indice) {
    inscripciones.splice(indice, 1);
    guardarInscripciones();
    mostrarInscripciones();
}

// 6. EVENTO PARA PROCESAR EL FORMULARIO
formulario.addEventListener("submit", function (evento) {
    // Evita que el formulario recargue la página.
    evento.preventDefault();

    // Obtenemos los valores escritos por la persona.
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const actividad = document.getElementById("actividad").value;
    const mensaje = document.getElementById("mensajeUsuario").value.trim();

    // VALIDACIÓN: los campos principales deben estar completos.
    if (nombre === "" || correo === "" || actividad === "") {
        mensajeFormulario.textContent =
            "Completa el nombre, correo y actividad.";
        mensajeFormulario.className =
            "mensaje-formulario mensaje-error";
        return;
    }

    // Creamos un objeto con la información.
    const nuevaInscripcion = {
        nombre: nombre,
        correo: correo,
        actividad: actividad,
        mensaje: mensaje
    };

    // Agregamos el nuevo objeto a la lista.
    inscripciones.push(nuevaInscripcion);

    // Guardamos y actualizamos la pantalla.
    guardarInscripciones();
    mostrarInscripciones();

    // Mostramos un mensaje de éxito.
    mensajeFormulario.textContent =
        "¡Inscripción registrada correctamente!";
    mensajeFormulario.className =
        "mensaje-formulario mensaje-exito";

    // Limpia los campos del formulario.
    formulario.reset();
});

// 7. EVENTO PARA LIMPIAR TODA LA LISTA
botonLimpiar.addEventListener("click", function () {
    const confirmar =
        confirm("¿Deseas eliminar todas las inscripciones?");

    if (confirmar) {
        inscripciones = [];
        guardarInscripciones();
        mostrarInscripciones();

        mensajeFormulario.textContent =
            "Se eliminaron todas las inscripciones.";
        mensajeFormulario.className =
            "mensaje-formulario mensaje-exito";
    }
});

// 8. MOSTRAMOS LOS DATOS AL ABRIR LA PÁGINA
mostrarInscripciones();
