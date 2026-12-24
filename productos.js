
const productos = [

    {
        etiqueta: "ANSES",
        titulo: "Préstamos personales ANSES",
        descripcion: "Jubilados y pensionados de ANSES.",
        monto: "$3.000.000",
        link: "productos/anses.html"
    },

    {
        etiqueta: "DECRETO 352",
        titulo: "Préstamos personales Decreto 352",
        descripcion: "Financiación para beneficiarios del Decreto 352.",
        monto: "$10.000.000",
        link: "productos/decreto-352.html"
    },

    {
        etiqueta: "IPS",
        titulo: "Préstamos personales IPS",
        descripcion: "Jubilados y pensionados del Instituto de Previsión Social.",
        monto: "$3.000.000",
        link: "productos/ips.html"
    },

    {
        etiqueta: "SERVICIO PENITENCIARIO",
        titulo: "Préstamos personales Servicio Penitenciario",
        descripcion: "Financiación para personal del Servicio Penitenciario.",
        monto: "$3.000.000",
        link: "productos/servicio-penitenciario.html"
    },

    {
        etiqueta: "CBU NACIÓN",
        titulo: "Préstamos personales CBU Nación",
        descripcion: "Administración Pública Nacional, jubilados y pensionados de la Caja de Policía Federal e IAF.",
        monto: "$1.500.000",
        link: "productos/cbu-nacion.html"
    },

    {
        etiqueta: "MINISTERIO DE SEGURIDAD",
        titulo: "Préstamos personales Ministerio de Seguridad",
        descripcion: "Policía de la Provincia de Buenos Aires.",
        monto: "$2.000.000",
        link: "productos/policia-bonaerense.html"
    },

    {
        etiqueta: "POLICÍA DE LA CIUDAD",
        titulo: "Préstamos personales Policía de la Ciudad",
        descripcion: "Financiación por haberes para personal de la Policía de la Ciudad.",
        monto: "$5.000.000",
        link: "productos/policia-ciudad.html"
    },

    {
        etiqueta: "MINISTERIO DE SALUD",
        titulo: "Préstamos personales Ministerio de Salud",
        descripcion: "Financiación por haberes para personal del Ministerio de Salud.",
        monto: "$1.500.000",
        link: "productos/ministerio-salud.html"
    },

    {
        etiqueta: "CBU BAPRO",
        titulo: "Préstamos personales Banco Provincia",
        descripcion: "Financiación para clientes del Banco Provincia.",
        monto: "$1.500.000",
        link: "productos/cbu-bapro.html"
    },

    {
        etiqueta: "GOBIERNO DE LA CIUDAD",
        titulo: "Préstamos personales GCBA",
        descripcion: "Empleados de todos los organismos de C.A.B.A.",
        monto: "$10.000.000",
        link: "productos/gobierno-ciudad.html"
    },

    {
        etiqueta: "Caja de Policía Federal",
        titulo: "Préstamos personales Caja de Policía Federal",
        descripcion: "Financiación para retirados de la Caja de Policía Federal.",
        monto: "$1.500.000",
        link: "productos/retirados-caja.html"
    },

    {
        etiqueta: "CULTURA Y EDUCACIÓN",
        titulo: "Préstamos personales CULTURA Y EDUCACIÓN",
        descripcion: "Financiación por haberes para docentes y auxiliares de la Dirección General de Cultura y Educación.",
        monto: "$5.000.000",
        link: "productos/cultura-educacion.html"
    }

];


// GENERAR LAS TARJETAS

const contenedor = document.getElementById("lista-productos");

contenedor.innerHTML = productos.map(producto => `

    <div class="swiper-slide">

        <article class="card-producto">

            <div class="contenido-card">

                <span class="etiqueta-producto">
                    ${producto.etiqueta}
                </span>

                <h3>${producto.titulo}</h3>

                <p>${producto.descripcion}</p>

                <div class="monto-producto">
                    Hasta ${producto.monto}
                </div>

                <a href="${producto.link}" class="boton-producto">
                    Conocer más →
                </a>

            </div>

        </article>

    </div>

`).join("");


// INICIALIZAR CARRUSEL

const swiper = new Swiper(".productos-swiper", {

    slidesPerView: 3,
    spaceBetween: 24,

    loop: true,

    autoplay: {
        delay: 4000,
        disableOnInteraction: false,
        pauseOnMouseEnter: true
    },

    pagination: {
        el: ".productos-swiper .swiper-pagination",
        clickable: true
    },

    navigation: {
        nextEl: ".productos-swiper .swiper-button-next",
        prevEl: ".productos-swiper .swiper-button-prev"
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
            spaceBetween: 15
        },

        600: {
            slidesPerView: 2,
            spaceBetween: 20
        },

        1000: {
            slidesPerView: 3,
            spaceBetween: 24
        }
    }

});
