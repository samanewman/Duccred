// ===================================
// WHATSAPP FLOTANTE - DUCCRED
// ===================================

// Elementos del formulario
const botonWhatsapp = document.getElementById("abrirWhatsapp");
const cerrarWhatsapp = document.getElementById("cerrarWhatsapp");
const formularioWhatsapp = document.getElementById("formularioWhatsapp");
const formWhatsapp = document.getElementById("formWhatsapp");

// Abrir y cerrar formulario
function mostrarFormulario(mostrar) {
    formularioWhatsapp.hidden = !mostrar;
    botonWhatsapp.setAttribute("aria-expanded", String(mostrar));

    if (mostrar) {
        document.getElementById("waNombre").focus();
    } else {
        botonWhatsapp.focus();
    }
}

botonWhatsapp.addEventListener("click", () => {
    mostrarFormulario(formularioWhatsapp.hidden);
});

cerrarWhatsapp.addEventListener("click", () => {
    mostrarFormulario(false);
});

// Cerrar con tecla Escape
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !formularioWhatsapp.hidden) {
        mostrarFormulario(false);
    }
});

// ===================================
// ENVIAR DATOS A WHATSAPP
// ===================================
// ===================================
// ENVÍO DE FORMULARIOS - DUCCRED
// ===================================

// Número de WhatsApp Business
const telefonoDuccred = "5491133813333";


// ===================================
// FUNCIÓN GENERAL PARA ENVIAR CONSULTAS
// ===================================

function enviarConsultaWhatsapp(formulario, campos) {

    const nombre = campos.nombre.value.trim();
    const dni = campos.dni.value.trim();
    const ocupacion = campos.ocupacion.value;
    const antiguedad = campos.antiguedad.value.trim();
    const descripcion = campos.descripcion.value.trim();

    // Validar campos
    if (!nombre || !dni || !ocupacion || !antiguedad || !descripcion) {
        alert("Por favor, completá todos los campos.");
        return false;
    }

    // Mensaje organizado
    const mensaje =
`*NUEVA CONSULTA - DUCCRED*
*Origen:* WEB

*Nombre y apellido:* ${nombre}
*DNI:* ${dni}
*Ocupación:* ${ocupacion}
*Antigüedad:* ${antiguedad}

*Descripción:*
${descripcion}`;

    // Crear enlace de WhatsApp
    const url = `https://wa.me/${telefonoDuccred}?text=${encodeURIComponent(mensaje)}`;

    // Abrir WhatsApp
    window.open(url, "_blank", "noopener,noreferrer");

    // Limpiar formulario
    formulario.reset();

    return true;
}


// ===================================
// FORMULARIO FLOTANTE
// ===================================

formWhatsapp.addEventListener("submit", function(event) {
    event.preventDefault();

    const campos = {
        nombre: document.getElementById("waNombre"),
        dni: document.getElementById("waDni"),
        ocupacion: document.getElementById("waOcupacion"),
        antiguedad: document.getElementById("waAntiguedad"),
        descripcion: document.getElementById("waDescripcion")
    };

    const enviado = enviarConsultaWhatsapp(this, campos);

    if (enviado) {
        // Cerrar formulario flotante
        mostrarFormulario(false);
    }
});


// ===================================
// FORMULARIO DE LA SECCIÓN CONTACTO
// ===================================

const formContacto = document.getElementById("formContacto");

formContacto.addEventListener("submit", function(event) {
    event.preventDefault();

    const campos = {
        nombre: document.getElementById("contactoNombre"),
        dni: document.getElementById("contactoDni"),
        ocupacion: document.getElementById("contactoOcupacion"),
        antiguedad: document.getElementById("contactoAntiguedad"),
        descripcion: document.getElementById("contactoDescripcion")
    };

    enviarConsultaWhatsapp(this, campos);
});