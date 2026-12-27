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