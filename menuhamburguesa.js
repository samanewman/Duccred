// ===================================
// MENÚ HAMBURGUESA - DUCCRED
// ===================================

const menuToggle = document.getElementById("menuToggle");
const menuItems = document.getElementById("menuItems");
const menuNav = document.querySelector(".menu");

// Abrir y cerrar menú
function alternarMenu() {

    const abierto = menuItems.classList.toggle("abierto");

    menuToggle.classList.toggle("activo", abierto);

    menuToggle.setAttribute("aria-expanded", String(abierto));

    menuToggle.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
}

// Cerrar menú
function cerrarMenu() {

    menuItems.classList.remove("abierto");
    menuToggle.classList.remove("activo");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menú de navegación");
}

// Click en hamburguesa
menuToggle.addEventListener("click", alternarMenu);

// Click en un enlace
menuItems.querySelectorAll("a").forEach(enlace => {
    enlace.addEventListener("click", cerrarMenu);
});

// Click fuera del menú
document.addEventListener("click", function(event) {

    if (!menuNav.contains(event.target)) {
        cerrarMenu();
    }

});

// Cerrar con Escape
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        cerrarMenu();
    }

});

// Cerrar si vuelve a tamaño escritorio
window.addEventListener("resize", function() {

    if (window.innerWidth > 768) {
        cerrarMenu();
    }

});