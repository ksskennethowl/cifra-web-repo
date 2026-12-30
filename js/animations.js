const titles = document.querySelectorAll("h2");

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("h2-show");
        } else {
            entry.target.classList.remove("h2-show");
        }

    });

}, {
    threshold: 0.3
});

titles.forEach((title) => {
    observer.observe(title);
});

/*Se cambio la imagen por texto en el modal de las cards*/
//MOSTRAR IMAGENES
/*function mostrarImagen(numero) {

    const imagenes = {
        1: "assets/services-image/image-1.webp",
        2: "assets/services-image/image-2.webp",
        3: "assets/services-image/image-3.webp",
        4: "assets/services-image/image-4.webp",
        5: "assets/services-image/image-5.webp"
    };

    document.getElementById("imagenModal").src = imagenes[numero];

    document.getElementById("miModal").style.display = "flex";
}

function cerrarModal() {
    document.getElementById("miModal").style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById("miModal");

    if (event.target === modal) {
        cerrarModal();
    }
};

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        cerrarModal();
    }
});*/

// MOSTRAR INFORMACIÓN DE SERVICIOS
function mostrarInformacion(numero) {

    const servicios = {

        1: {
            titulo: "Asesoría Fiscal y Financiera",
            descripcion: "Asesoría y capacitación con acompañamiento a la gerencia y colaboradores en temas contables y fiscales, talleres y capacitación para equipos."
        },

        2: {
            titulo: "Auditoría",
            descripcion: "Revisión independiente en en auditoría financiera, control interno y auditoría interna."
        },

        3: {
            titulo: "Impuestos",
            descripcion: "Consultoría fiscal, declaraciones y gestión de riesgos, tributarios. Servicios legales y fiscales, atención a fiscalización, descargos, recursos de reposición y trámites ante SAR."
        },

        4: {
            titulo: "Contabilidad",
            descripcion: "Contabilidad de Outsourcing, registro de diario, registro de facturación, ventas, compras y llevanza de auxiliares."
        },

        5: {
            titulo: "Soluciones Tecnológicas",
            descripcion: "Venta de QuickBooks sistema cifra RRHH de ventas, operaciones y sistemas a la medida así como Excel hechos para optimización."
        }

    };

    document.getElementById("tituloModal").textContent =
        servicios[numero].titulo;

    document.getElementById("textoModal").textContent =
        servicios[numero].descripcion;

    document.getElementById("miModal").style.display = "flex";
}


// CERRAR MODAL
function cerrarModal() {
    document.getElementById("miModal").style.display = "none";
}


// CERRAR AL HACER CLIC FUERA
window.onclick = function(event) {

    const modal = document.getElementById("miModal");

    if (event.target === modal) {
        cerrarModal();
    }

};


// CERRAR CON ESCAPE
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        cerrarModal();
    }

});