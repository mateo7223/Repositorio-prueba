// =========================================================
// 1. BUSCAMOS LOS ELEMENTOS DEL HTML
// =========================================================
const formulario = document.getElementById("formulario");
const mensajeFormulario = document.getElementById("mensajeFormulario");
const listaRegistros = document.getElementById("listaRegistros");
const botonLimpiar = document.getElementById("botonLimpiar");
const totalInscritos = document.getElementById("totalInscritos");


// =========================================================
// 2. RECUPERAMOS LAS INSCRIPCIONES GUARDADAS
// =========================================================
// LocalStorage conserva los datos aunque la página se recargue.
// JSON.parse convierte el texto guardado nuevamente en una lista.
let inscripciones =
    JSON.parse(localStorage.getItem("inscripcionesFundacion")) || [];


// =========================================================
// 3. GUARDAMOS LA LISTA EN EL NAVEGADOR
// =========================================================
function guardarInscripciones() {
    // JSON.stringify convierte la lista en texto para poder guardarla.
    localStorage.setItem(
        "inscripcionesFundacion",
        JSON.stringify(inscripciones)
    );
}


// =========================================================
// 4. MOSTRAMOS LAS INSCRIPCIONES EN LA PÁGINA
// =========================================================
function mostrarInscripciones() {
    // Actualiza el número total de personas registradas.
    totalInscritos.textContent = inscripciones.length;

    // Limpia la lista antes de volver a dibujarla.
    listaRegistros.innerHTML = "";

    // Mensaje cuando aún no existen registros.
    if (inscripciones.length === 0) {
        listaRegistros.innerHTML =
            '<p class="sin-registros">Todavía no existen inscripciones.</p>';
        return;
    }

    // Recorremos la lista y creamos una tarjeta por persona.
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
                <span>Registrado: ${inscripcion.fecha}</span>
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


// =========================================================
// 5. ELIMINAMOS UNA INSCRIPCIÓN
// =========================================================
function eliminarInscripcion(indice) {
    inscripciones.splice(indice, 1);
    guardarInscripciones();
    mostrarInscripciones();
}


// =========================================================
// 6. PROCESAMOS EL FORMULARIO
// =========================================================
formulario.addEventListener("submit", function (evento) {
    // Evita que el navegador recargue la página.
    evento.preventDefault();

    // Obtenemos los datos escritos en el formulario.
    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const actividad = document.getElementById("actividad").value;
    const mensaje = document.getElementById("mensajeUsuario").value.trim();

    // Verificamos que los campos obligatorios estén completos.
    if (nombre === "" || correo === "" || actividad === "") {
        mensajeFormulario.textContent =
            "Completa el nombre, correo y actividad.";
        mensajeFormulario.className =
            "mensaje-formulario mensaje-error";
        return;
    }

    // Evita registrar dos veces el mismo correo.
    const correoRepetido = inscripciones.some(function (inscripcion) {
        return inscripcion.correo.toLowerCase() === correo.toLowerCase();
    });

    if (correoRepetido) {
        mensajeFormulario.textContent =
            "Este correo ya se encuentra registrado.";
        mensajeFormulario.className =
            "mensaje-formulario mensaje-error";
        return;
    }

    // Creamos un objeto con todos los datos de la inscripción.
    const nuevaInscripcion = {
        nombre: nombre,
        correo: correo,
        actividad: actividad,
        mensaje: mensaje,
        fecha: new Date().toLocaleString("es-EC")
    };

    // Agregamos la inscripción a la lista.
    inscripciones.push(nuevaInscripcion);

    // Guardamos los datos y actualizamos la pantalla.
    guardarInscripciones();
    mostrarInscripciones();

    mensajeFormulario.textContent =
        "¡Inscripción guardada correctamente!";
    mensajeFormulario.className =
        "mensaje-formulario mensaje-exito";

    // Limpia el formulario para registrar otra persona.
    formulario.reset();
});


// =========================================================
// 7. ELIMINAMOS TODAS LAS INSCRIPCIONES
// =========================================================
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


// =========================================================
// 8. MOSTRAMOS LOS DATOS GUARDADOS AL ABRIR LA PÁGINA
// =========================================================
mostrarInscripciones();
