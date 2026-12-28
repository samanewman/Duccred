// ===================================
// AJUSTE AUTOMÁTICO DEL HEADER
// ===================================

const header = document.querySelector("header");

function actualizarAlturaHeader() {
    if (!header) return;

    const altura = header.getBoundingClientRect().height;

    document.documentElement.style.setProperty(
        "--altura-header",
        `${altura}px`
    );
}

// Calcular al cargar la página
actualizarAlturaHeader();

// Actualizar cuando cambie el tamaño del header
if (header) {
    const observer = new ResizeObserver(actualizarAlturaHeader);
    observer.observe(header);
}

// Actualizar cuando cambie el tamaño de la ventana
window.addEventListener("resize", actualizarAlturaHeader);