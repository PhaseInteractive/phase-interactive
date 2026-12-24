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

let currentGalleryIndex = 1;
let galleryTrack = null;


const games = {
    riverside: {
        title: "Riverside",
        description: "Explore a vast open world, fish for exclusive fish, trade with NPCs, and make a life along the riverside.",
        buyLink: "YOUR-RIVERSIDE-ITCH-IO-LINK",
        demoLink: "YOUR-RIVERSIDE-DEMO-LINK",
        hero: "images/riverside-hero.png",
        gallery: [1, 2, 3, 4, 5, 6, 7],
        tagline: "A WORLD WAITING TO BE DISCOVERED",
        intro: "Discover a peaceful world filled with secrets, unique characters, and adventures waiting around every corner.",
        aboutImage: "images/riverside-about.png",
        aboutText: "Riverside is an open-world RPG where you can fish, trade with NPCs, explore new locations, and build your own life along the river. Discover hidden secrets, meet new characters, and explore the world at your own pace."
    },

    miningSimulator: {
        title: "Mining Simulator",
        description: "YOUR MINING SIMULATOR DESCRIPTION",
        buyLink: "YOUR-MINING-SIMULATOR-ITCH-IO-LINK",
        demoLink: "YOUR-MINING-SIMULATOR-DEMO-LINK",
        hero: "images/mining-hero.png",
        gallery: [1, 2, 3, 4, 5, 6, 7],
        tagline: "YOUR TAGLINE",
        intro: "YOUR INTRODUCTION",
        aboutImage: "images/mining-about.png",
        aboutText: "YOUR ABOUT TEXT"
    }
};

function updateGallery() {
    if (!galleryTrack) return;

    const firstSlide = galleryTrack.querySelector(".gallery-slide");
    if (!firstSlide) return;

    const slideWidth = firstSlide.offsetWidth;
    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 0;

    const offset = (slideWidth + gap) * currentGalleryIndex;

    galleryTrack.style.transform = `translateX(-${offset}px)`;
}

function updateGallery() {
    if (!galleryTrack) return;

    const gallery = document.getElementById("game-gallery");
    const firstSlide = galleryTrack.querySelector(".gallery-slide");

    if (!gallery || !firstSlide) return;

    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 0;
    const slideWidth = (gallery.clientWidth - gap * 4) / 5;
    galleryTrack.querySelectorAll(".gallery-slide").forEach(function(slide) {
        slide.style.flex = `0 0 ${slideWidth}px`;
        slide.style.width = `${slideWidth}px`;
    });
    const offset = (slideWidth + gap) * currentGalleryIndex;

    galleryTrack.style.transform = `translateX(-${offset}px)`;
}


function renderGame(gameId) {
    const game = games[gameId];

    if (!game) return;

    document.getElementById("game-title").textContent = game.title;
    document.getElementById("game-description").textContent = game.description;

    document.getElementById("game-buy-button").href = game.buyLink;
    document.getElementById("game-demo-button").href = game.demoLink;

    document.getElementById("game-hero").style.backgroundImage =
        `linear-gradient(rgba(15, 11, 25, 0.25), rgba(15, 11, 25, 0.75)), url('${game.hero}')`;

    document.getElementById("game-about-text").textContent = game.aboutText;

    const gallery = document.getElementById("game-gallery");

    gallery.innerHTML = "";

    galleryTrack = document.createElement("div");
    galleryTrack.className = "gallery-track";

    gallery.appendChild(galleryTrack);

    game.gallery.forEach(function(item, index) {
        const slide = document.createElement("div");
        slide.className = "gallery-slide";

        if (typeof item === "string") {
            const img = document.createElement("img");

            img.src = item;
            img.alt = game.title + " screenshot " + (index + 1);

            slide.appendChild(img);
        } else {
            slide.classList.add("gallery-placeholder");
            slide.textContent = "Screenshot " + item;
        }

        galleryTrack.appendChild(slide);
    });
    
    currentGalleryIndex = 1;

    requestAnimationFrame(function() {
        updateGallery();
    });
}


function openGame(gameId) {
    if (!games[gameId]) return;

    sessionStorage.setItem("currentGame", gameId);

    renderGame(gameId);

    window.location.hash = "game-detail";
}


function updatePage() {
    let currentPage = window.location.hash.substring(1);

    const validPages = [
        "home",
        "games",
        "about",
        "devlog",
        "contact",
        "game-detail"
    ];

    if (!validPages.includes(currentPage)) {
        currentPage = "home";
    }

    if (currentPage === "game-detail") {
        const gameId = sessionStorage.getItem("currentGame");
    
        if (!gameId || !games[gameId]) {
            currentPage = "games";
        } else {
            renderGame(gameId);
        }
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

document.querySelector(".gallery-prev").addEventListener("click", function() {
    if (!galleryTrack) return;

    if (currentGalleryIndex > 0) {
        currentGalleryIndex--;
        updateGallery();
    }
});


document.querySelector(".gallery-next").addEventListener("click", function() {
    if (!galleryTrack) return;

    const totalSlides = galleryTrack.children.length;

    // Stop when the final five screenshots are visible.
    const maximumIndex = Math.max(0, totalSlides - 5);

    if (currentGalleryIndex < maximumIndex) {
        currentGalleryIndex++;
        updateGallery();
    }
});

window.addEventListener("resize", updateGallery);
