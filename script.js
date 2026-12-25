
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
let galleryVisibleCount = null;

function getGalleryVisibleCount() {
    return window.matchMedia("(max-width: 650px)").matches ? 1 : 5;
}

const games = {
    riverside: {
        status: "incomplete",
        title: "Riverside",
        description: "Explore a vast open world, catch rare fish and exclusive sea creatures, trade with NPCs, uncover hidden secrets, and build your own life along the riverside.",
        buyLink: "YOUR-RIVERSIDE-ITCH-IO-LINK",
        demoLink: "YOUR-RIVERSIDE-DEMO-LINK",
        hero: "images/riverside-hero.png",
        gallery: [1, 2, 3, 4, 5, 6, 7],
        tagline: "A WORLD WAITING TO BE DISCOVERED",
        intro: "Discover a peaceful world filled with secrets, unique characters, and adventures waiting around every corner.",
        aboutImage: "images/riverside-about.png",
        aboutText: "Riverside is an immersive open-world RPG where adventure, exploration, and relaxation come together in a world filled with endless possibilities. Cast your line into beautiful rivers and discover a wide variety of fish and rare aquatic creatures waiting to be caught. Explore new locations, trade your valuable catches with NPCs, and meet unique characters along your journey. As you venture further into the world, uncover hidden secrets, discover exciting opportunities, and experience everything Riverside has to offer. Whether you're searching for the rarest creatures, exploring unfamiliar places, or simply enjoying the peaceful life by the water, your adventure is yours to shape. Take your time, follow your curiosity, and create your own story along the riverside."
    },

    miningSimulator: {
        status: "incomplete",
        title: "Miners Tomb",
        description: "Venture deep underground, mine valuable resources, upgrade your gear, and uncover the dark secrets behind mysterious disappearances.",
        buyLink: "YOUR-MINING-SIMULATOR-ITCH-IO-LINK",
        demoLink: "YOUR-MINING-SIMULATOR-DEMO-LINK",
        hero: "images/mining-hero.png",
        gallery: [1, 2, 3, 4, 5, 6, 7],
        tagline: "YOUR TAGLINE",
        intro: "YOUR INTRODUCTION",
        aboutImage: "images/mining-about.png",
        aboutText: "Miner's Tomb is a mysterious mining simulator where adventure, exploration, and danger await beneath the surface. Venture deep underground to mine valuable resources, sell your discoveries for coins, and upgrade your equipment to reach even greater depths. But there's more to these mines than meets the eye. Miners have been mysteriously disappearing, leaving behind unanswered questions and dark secrets waiting to be uncovered. As you progress, embark on a thrilling journey to uncover the truth behind these strange disappearances. Will you solve the mystery, or become another miner lost to the depths?"
    },
    clashDerby: {
        status: "incomplete",
        title: "Clash Derby",
        description: "Race through action-packed levels, battle opponents with powerful weapons, upgrade and customize your cars, unlock exclusive rewards, and dominate the competition in career mode or multiplayer.",
        buyLink: "YOUR-CLASH-DERBY-ITCH-IO-LINK",
        demoLink: "YOUR-CLASH-DERBY-DEMO-LINK",
        hero: "images/clash-hero.png",
        gallery: [1, 2, 3, 4, 5, 6, 7],
        tagline: "YOUR TAGLINE",
        intro: "YOUR INTRODUCTION",
        aboutImage: "images/clash-about.png",
        aboutText: "Enter an action-packed 2D racing game where speed, destruction, and competition come together in a world of endless possibilities. Race through exciting levels, battle opponents with powerful weapons, and customize your cars with unique upgrades and defenses. Take on challenging NPCs in career mode or compete against real players in multiplayer as you fight your way to victory. Earn money by winning races, completing quests, destroying opponents, and performing incredible tricks. Unlock new cars, discover powerful upgrades through chests, and build the ultimate racing machine. Progress through seasonal reward passes to earn exclusive items, valuable tokens, and limited-time upgrades. Whether you're chasing victory, collecting rare cars, or dominating the competition with unstoppable weapons, every race brings new opportunities. Upgrade your ride, master the tracks, and prove you have what it takes to become the ultimate champion."
    }
};


const devlogs = [
    {
        id: "webpage-finished",
        category: "MAJOR UPDATE",
        date: "12/24/2026",
        title: "Webpage Finished!",
        preview: "We're excited to announce that the official Phase Interactive website is finally complete! As a brand-new...",
        image: "Website finished article photo.png",
        content: [
            "We're excited to announce that the official Phase Interactive website is finally complete! As a brand-new independent game development studio, this marks one of our first major milestones and the beginning of an exciting journey.",
            "Phase Interactive was created with a simple goal: to develop unique, creative, and memorable gaming experiences. Although we're still in the early stages and haven't released any games yet, we have big ambitions for the future. We believe games should inspire curiosity, encourage exploration, and provide experiences that players can truly enjoy.",
            "Our new website is the first step toward making those ambitions a reality. It gives us a place to introduce ourselves, showcase our ideas, and share our progress as we begin our journey into game development.",
            "Explore Our Website",
            "We've designed our website to be simple, modern, and easy to navigate, with several sections dedicated to different aspects of Phase Interactive.",
            "Home: The starting point of our website, introducing visitors to Phase Interactive and our vision for creating immersive worlds, exciting adventures, and unique gaming experiences.",
            "Games: A dedicated section showcasing our planned projects, including Miner's Tomb and Riverside. Although neither game has been released yet, visitors can learn about their concepts, gameplay ideas, and what we hope to create.",
            "About: Learn more about who we are, our values, and our goals as a new independent game development studio. We're passionate about creativity, originality, and building games that offer something special.",
            "Devlog: Follow our development journey through announcements, progress reports, and behind-the-scenes updates. We hope to share both our achievements and the challenges we encounter as we learn and grow.",
            "Contact: A place for visitors to reach out with questions, suggestions, feedback, or anything else related to Phase Interactive.",
            "Our Vision for the Future",
            "While Phase Interactive is only just getting started, we're excited about the possibilities ahead. Our focus is on learning, experimenting with new ideas, and gradually turning our game concepts into playable experiences. We know that building games takes time, dedication, and plenty of trial and error. Rather than rushing to release something, we want to focus on creating experiences we're genuinely proud of.",
            "As we continue developing our projects, we'll use this website to share our progress, introduce new ideas, and keep everyone informed about what's happening behind the scenes.",
            "Just the Beginning",
            "Completing our website is an exciting first step, but there's still a long journey ahead. We may be a new studio with no released games yet, but we're determined to turn our ideas into reality.",
            "Thank you to everyone taking the time to discover Phase Interactive and learn about what we hope to accomplish. Welcome to Phase Interactive. Our journey starts here!"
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
        image.className = "devlog-photo";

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

    const visibleCount = getGalleryVisibleCount();
    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 0;
    if (galleryVisibleCount !== visibleCount) {
        galleryVisibleCount = visibleCount;

        currentGalleryIndex = visibleCount === 1
            ? Math.floor(galleryTrack.children.length / 2)
            : 1;
    }

    const slideWidth =
        (gallery.clientWidth - gap * (visibleCount - 1)) / visibleCount;

    if (slideWidth <= 0) return;

    galleryTrack.querySelectorAll(".gallery-slide").forEach(function(slide) {
        slide.style.flex = `0 0 ${slideWidth}px`;
        slide.style.width = `${slideWidth}px`;
    });

    const maximumIndex = Math.max(
        0,
        galleryTrack.children.length - visibleCount
    );

    currentGalleryIndex = Math.min(currentGalleryIndex, maximumIndex);

    const offset = (slideWidth + gap) * currentGalleryIndex;

    galleryTrack.style.transform = `translateX(-${offset}px)`;
}

function renderGame(gameId) {
    const game = games[gameId];
    if (!game) return;

    document.getElementById("game-title").textContent = game.title;
    document.getElementById("game-description").textContent = game.description;
    const statusLabel = document.getElementById("game-detail-status");

    statusLabel.textContent = game.status === "completed"
        ? "AVAILABLE NOW"
        : "IN DEVELOPMENT";
    document.querySelectorAll(`[data-game-status="${gameId}"]`).forEach(function(label) {
        label.textContent = game.status === "completed"
            ? "AVAILABLE NOW"
            : "IN DEVELOPMENT";
    });
    const buyButton = document.getElementById("game-buy-button");
    const demoButton = document.getElementById("game-demo-button");
    
    if (game.status === "completed") {
        buyButton.href = game.buyLink;
        demoButton.href = game.demoLink;
    
        buyButton.style.display = "";
        demoButton.style.display = "";
    } else {
        buyButton.style.display = "none";
        demoButton.style.display = "none";
    }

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

        galleryVisibleCount = null;
    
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
document.querySelectorAll(
    ".topbar nav a, .footer-nav a, .logo-link, .footer-logo"
).forEach(function(link) {
    link.addEventListener("click", function(event) {
        const targetHash = link.getAttribute("href");

        if (!targetHash || !targetHash.startsWith("#")) return;

        event.preventDefault();

        if (window.location.hash === targetHash) {
            window.scrollTo(0, 0);
        } else {
            window.location.hash = targetHash;
        }
    });
});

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

    const visibleCount = getGalleryVisibleCount();
    const maximumIndex = Math.max(
        0,
        galleryTrack.children.length - visibleCount
    );

    if (currentGalleryIndex < maximumIndex) {
        currentGalleryIndex++;
        updateGallery();
    }
});
