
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

const devlogs = [
    {
        id: "character-sprites",
        category: "MAJOR UPDATE",
        date: "DATE HERE",
        title: "New Character Sprites!",
        preview: "We've finished creating our new character sprites! Take a look at the latest additions to our games...",
        image: "Phase-Interactive-Logo.svg",
        content: [
            "This is where the full article begins. Write your introduction here.",
            "You can add another paragraph here to explain more about the update.",
            "You can keep adding paragraphs for as long as the article needs."
        ]
    },

    {
        id: "building-the-world",
        category: "DEVELOPMENT UPDATE",
        date: "DATE HERE",
        title: "Building the World",
        preview: "We've been working on new areas, environments, and exploring ideas for our upcoming games...",
        image: "Phase-Interactive-Logo.svg",
        content: [
            "This is where the full article about building the world goes.",
            "Write about the environments, locations, and ideas you've been developing."
        ]
    },

    {
        id: "mining-progress",
        category: "GAME UPDATE",
        date: "DATE HERE",
        title: "Mining Simulator Progress",
        preview: "Development continues on Mining Simulator! Here's a look at some of the things we've been working on...",
        image: "Phase-Interactive-Logo.svg",
        content: [
            "This is where the full Mining Simulator progress article goes.",
            "Describe the new features, improvements, and other development progress."
        ]
    }
];

function renderDevlogCards() {
    const list = document.getElementById("devlog-list");

    if (!list) return;

    list.innerHTML = "";

    devlogs.forEach(function(article) {
        const card = document.createElement("article");
        card.className = "devlog-card reveal";

        const art = document.createElement("div");
        art.className = "devlog-art devlog-art-logo";

        const image = document.createElement("img");
        image.src = article.image;
        image.alt = article.title;
        image.className = "devlog-logo";

        art.appendChild(image);

        const info = document.createElement("div");
        info.className = "devlog-info";

        const meta = document.createElement("div");
        meta.className = "devlog-meta";

        const category = document.createElement("span");
        category.className = "devlog-category";
        category.textContent = article.category;

        const date = document.createElement("time");
        date.className = "devlog-date";
        date.textContent = article.date;

        meta.appendChild(category);
        meta.appendChild(date);

        const title = document.createElement("h3");
        title.textContent = article.title;

        const preview = document.createElement("p");
        preview.textContent = article.preview;

        const button = document.createElement("button");
        button.className = "devlog-button";
        button.type = "button";
        button.textContent = "Read More →";

        button.addEventListener("click", function() {
            openDevlog(article.id);
        });

        info.appendChild(meta);
        info.appendChild(title);
        info.appendChild(preview);
        info.appendChild(button);

        card.appendChild(art);
        card.appendChild(info);

        list.appendChild(card);
    });
}


function openDevlog(articleId) {
    const article = devlogs.find(function(item) {
        return item.id === articleId;
    });

    if (!article) return;

    sessionStorage.setItem("currentDevlog", articleId);

    window.location.hash = "devlog-article";
}


function renderDevlogArticle(articleId) {
    const article = devlogs.find(function(item) {
        return item.id === articleId;
    });

    if (!article) return false;

    document.getElementById("article-title").textContent = article.title;
    document.getElementById("article-date").textContent = article.date;

    const content = document.getElementById("article-content");
    content.innerHTML = "";

    article.content.forEach(function(paragraph) {
        const p = document.createElement("p");
        p.textContent = paragraph;
        content.appendChild(p);
    });

    return true;
}

function updateGallery() {
    if (!galleryTrack) return;

    const gallery = document.getElementById("game-gallery");
    if (!gallery) return;

    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 0;
    const slideWidth = (gallery.clientWidth - gap * 4) / 5;

    if (slideWidth <= 0) return;

    galleryTrack.querySelectorAll(".gallery-slide").forEach(function(slide) {
        slide.style.flex = `0 0 ${slideWidth}px`;
        slide.style.width = `${slideWidth}px`;
    });

    const maximumIndex = Math.max(0, galleryTrack.children.length - 5);
    currentGalleryIndex = Math.min(currentGalleryIndex, maximumIndex);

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

    requestAnimationFrame(updateGallery);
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
        "game-detail",
        "devlog-article"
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
    
    if (currentPage === "devlog-article") {
        const articleId = sessionStorage.getItem("currentDevlog");
    
        if (!articleId || !renderDevlogArticle(articleId)) {
            currentPage = "devlog";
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

    if (currentPage === "game-detail") {
        requestAnimationFrame(updateGallery);
    }
}

window.addEventListener("hashchange", updatePage);
window.addEventListener("resize", updateGallery);

renderDevlogCards();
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
    if (!galleryTrack || currentGalleryIndex <= 0) return;

    currentGalleryIndex--;
    updateGallery();
});

document.querySelector(".gallery-next").addEventListener("click", function() {
    if (!galleryTrack) return;

    const maximumIndex = Math.max(0, galleryTrack.children.length - 5);

    if (currentGalleryIndex < maximumIndex) {
        currentGalleryIndex++;
        updateGallery();
    }
});
allery);
