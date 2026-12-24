const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        } else {
            entry.target.classList.remove("visible");
        }
    });
}, {
    threshold: 0.12
});

function updatePage() {
    let currentPage = window.location.hash.substring(1);

    const validPages = [
        "home",
        "games",
        "about",
        "devlog",
        "contact",
        "star-explorer"
    ];

    if (!validPages.includes(currentPage)) {
        currentPage = "home";
    }

    window.scrollTo(0, 0);

    document.querySelectorAll(".page").forEach(function(page) {
        if (page.id === currentPage) {
            page.classList.add("visible");
        } else {
            page.classList.remove("visible");
        }
    });

    document.querySelectorAll(".topbar nav a").forEach(function(link) {
        if (link.getAttribute("href") === "#" + currentPage) {
            link.classList.add("selected");
            link.setAttribute("aria-current", "page");
        } else {
            link.classList.remove("selected");
            link.removeAttribute("aria-current");
        }
    });

    observer.disconnect();

    document.querySelectorAll(".page.visible .reveal").forEach(function(element) {
        observer.observe(element);
    });
}

window.addEventListener("hashchange", updatePage);

updatePage();

document.querySelectorAll(".about-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const paragraph = button.previousElementSibling;

        paragraph.classList.toggle("expanded");

        if (paragraph.classList.contains("expanded")) {
            button.textContent = "Read Less ↑";
        } else {
            button.textContent = "Read More ↓";
        }
    });
});

document.querySelectorAll(".about-button").forEach(function(button) {
    button.addEventListener("click", function() {
        const paragraph = button.previousElementSibling;

        paragraph.classList.toggle("expanded");

        if (paragraph.classList.contains("expanded")) {
            button.textContent = "Read Less ↑";
        } else {
            button.textContent = "Read More ↓";
        }
    });
});
