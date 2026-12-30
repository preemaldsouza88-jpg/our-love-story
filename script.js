// =====================================
// REALISTIC BOOK PAGE TURNING
// =====================================

let pageFlip = null;
let currentPhoto = 1;
const totalPhotos = 20;

window.addEventListener("load", function () {

    const book = document.getElementById("book");

    if (typeof St === "undefined") {
        alert(
            "The book animation could not load. Please check your internet connection."
        );
        return;
    }

    pageFlip = new St.PageFlip(book, {
        width: 450,
        height: 600,

        size: "stretch",

        minWidth: 280,
        maxWidth: 900,

        minHeight: 400,
        maxHeight: 650,

        showCover: true,
        usePortrait: true,

        drawShadow: true,
        flippingTime: 1100,

        maxShadowOpacity: 0.4,
        mobileScrollSupport: false,
        autoSize: true
    });

    pageFlip.loadFromHTML(
        document.querySelectorAll(".book-page")
    );

    pageFlip.on("flip", function (event) {

        const pageIndex = event.data;

        // Reset slideshow when entering the memories page
        if (pageIndex === 4) {
            resetSlideshow();
        }

    });

});


// =====================================
// TURN TO NEXT PAGE
// =====================================

function nextPage() {

    if (pageFlip) {
        pageFlip.flipNext();
    }

}


// =====================================
// BEACH YES REVEAL
// =====================================

function revealYes() {

    const message = document.getElementById("yesMessage");
    const nextButton = document.getElementById("beachNext");

    message.classList.remove("hidden");
    nextButton.classList.remove("hidden");

    heartCelebration();

}


// =====================================
// PHOTO SLIDESHOW
// =====================================

function updatePhotoInfo() {

    const counter = document.getElementById("memoryCounter");
    const caption = document.getElementById("memoryCaption");
    const finishButton = document.getElementById("finishMemories");

    if (counter) {
        counter.textContent = currentPhoto + " / " + totalPhotos;
    }

    if (caption) {
        caption.textContent =
            "Memory " + currentPhoto + " of us ❤️";
    }

    if (finishButton) {

        if (currentPhoto === totalPhotos) {
            finishButton.classList.remove("hidden");
        } else {
            finishButton.classList.add("hidden");
        }

    }

}


function changePhoto(direction) {

    const photo = document.getElementById("memoryPhoto");

    if (!photo) return;

    let nextNumber = currentPhoto + direction;

    if (nextNumber < 1) {
        nextNumber = totalPhotos;
    }

    if (nextNumber > totalPhotos) {
        nextNumber = 1;
    }

    const newImage = new Image();

    newImage.onload = function () {

        currentPhoto = nextNumber;

        photo.classList.add("changing");

        setTimeout(function () {

            photo.src = newImage.src;

            photo.classList.remove("changing");

            updatePhotoInfo();

        }, 250);

    };

    newImage.onerror = function () {

        alert(
            "Could not find photo" +
            nextNumber +
            ".jpeg. Please check your photos folder."
        );

    };

    newImage.src = "photos/photo" + nextNumber + ".jpeg";

}


function nextPhoto() {
    changePhoto(1);
}


function previousPhoto() {
    changePhoto(-1);
}


function resetSlideshow() {

    currentPhoto = 1;

    const photo = document.getElementById("memoryPhoto");

    if (photo) {
        photo.src = "photos/photo1.jpeg";
        photo.classList.remove("changing");
    }

    updatePhotoInfo();

}


// =====================================
// FINAL PROPOSAL BUTTON
// =====================================

function finalYes() {

    const message = document.getElementById("finalMessage");

    message.classList.remove("hidden");

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    heartCelebration();

    const emojis = [
        "💋",
        "😘",
        "🤗",
        "❤️",
        "💕",
        "🫂"
    ];

    for (let i = 0; i < 35; i++) {

        const love = document.createElement("span");

        love.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        love.className = "love-fly";

        love.style.left = Math.random() * 100 + "vw";
        love.style.top = Math.random() * 100 + "vh";

        love.style.fontSize =
            (25 + Math.random() * 25) + "px";

        document.body.appendChild(love);

        setTimeout(function () {
            love.remove();
        }, 3000);

    }

}


// =====================================
// FLOATING HEARTS
// =====================================

function createHeart() {

    const container = document.getElementById("heart-container");

    const heart = document.createElement("span");

    heart.className = "floating-heart";

    const hearts = ["❤️", "💕", "💗", "💖"];

    heart.textContent =
        hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 20) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    container.appendChild(heart);

    setTimeout(function () {
        heart.remove();
    }, 10000);

}


// =====================================
// FLOATING FLOWERS
// =====================================

function createPetal() {

    const container = document.getElementById("petal-container");

    const petal = document.createElement("span");

    petal.className = "floating-petal";

    const petals = ["🌸", "🌷", "💮"];

    petal.textContent =
        petals[Math.floor(Math.random() * petals.length)];

    petal.style.left = Math.random() * 100 + "vw";

    petal.style.fontSize = "20px";

    petal.style.animationDuration = "8s";

    container.appendChild(petal);

    setTimeout(function () {
        petal.remove();
    }, 9000);

}


// =====================================
// FLOATING SPARKLES
// =====================================

function createSparkle() {

    const container = document.getElementById("sparkle-container");

    const sparkle = document.createElement("span");

    sparkle.className = "floating-sparkle";

    sparkle.textContent = "✨";

    sparkle.style.left = Math.random() * 100 + "vw";

    sparkle.style.fontSize = "20px";

    sparkle.style.animationDuration = "6s";

    container.appendChild(sparkle);

    setTimeout(function () {
        sparkle.remove();
    }, 7000);

}


// =====================================
// HEART CELEBRATION
// =====================================

function heartCelebration() {

    for (let i = 0; i < 25; i++) {

        setTimeout(function () {
            createHeart();
        }, i * 80);

    }

}


// =====================================
// BACKGROUND ANIMATIONS
// =====================================

setInterval(createHeart, 900);

setInterval(createPetal, 1800);

setInterval(createSparkle, 1200);