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

//MOSTRAR IMAGENES
function mostrarImagen(numero) {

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
});