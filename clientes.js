// ===================================
// CLIENTES - DUCCRED
// ===================================

// AGREGAR O QUITAR CLIENTES ACÁ

const clientes = [
    {
        nombre: "AMEBO",
        logo: "imagenes/amebo-logo.png"
    },
    {
        nombre: "AGINCO",
        logo: "imagenes/logo-aginco.png"
    },
    {
        nombre: "AMAT",
        logo: "imagenes/logo-amat.png"
    },
    {
        nombre: "COINAG",
        logo: "imagenes/logo-coinag.png"
    },
        {
        nombre: "LEALTAD",
        logo: "imagenes/logo-lealtad.png"
    },
];


// ===================================
// GENERAR CARRUSEL AUTOMÁTICAMENTE
// ===================================

const clientesTrack = document.getElementById("clientesTrack");
const clientesCarrusel = document.getElementById("clientesCarrusel");

function crearLogo(cliente, duplicado = false) {

    const contenedor = document.createElement("div");
    contenedor.classList.add("cliente-logo");

    if (duplicado) {
        contenedor.setAttribute("aria-hidden", "true");
    }

    const imagen = document.createElement("img");
    imagen.src = cliente.logo;
    imagen.alt = duplicado ? "" : cliente.nombre;
    imagen.loading = "lazy";

    contenedor.appendChild(imagen);

    return contenedor;
}


// ===================================
// MOSTRAR CLIENTES
// ===================================

function mostrarClientes() {

    clientesTrack.innerHTML = "";

    // Si no hay clientes
    if (clientes.length === 0) {
        clientesCarrusel.style.display = "none";
        return;
    }

    clientesCarrusel.style.display = "";

    // Si hay un solo cliente, mostrarlo centrado
    if (clientes.length === 1) {

        clientesTrack.appendChild(
            crearLogo(clientes[0])
        );

        clientesTrack.classList.add("clientes-estatico");

        return;
    }

    // Si hay varios clientes, generar carrusel

    clientesTrack.classList.remove("clientes-estatico");

    // Logos originales
    clientes.forEach(cliente => {
        clientesTrack.appendChild(crearLogo(cliente));
    });

    // Logos duplicados para efecto infinito
    clientes.forEach(cliente => {
        clientesTrack.appendChild(crearLogo(cliente, true));
    });

}


// Ejecutar al cargar
mostrarClientes();