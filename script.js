
// ==================================
// 1. SELECT HTML ELEMENTS
// ==================================

const startButton = document.getElementById("startButton");
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");
const giftHint = document.getElementById("giftHint");
const letterButton = document.getElementById("letterButton");
const musicButton = document.getElementById("musicButton");
const birthdayMusic = document.getElementById("birthdayMusic");
const backButton = document.getElementById("backButton");


// ==================================
// 2. START BUTTON
// ==================================

startButton.addEventListener("click", function() {

    document.getElementById("gift").scrollIntoView({
        behavior: "smooth"
    });

});


// ==================================
// 3. OPEN GIFT
// ==================================

giftBox.addEventListener("click", function() {

    giftBox.textContent = "🎂";

    giftMessage.classList.remove("hidden");

    giftHint.textContent = "YOUR SURPRISE IS READY!";

});


// ==================================
// 4. OPEN BIRTHDAY LETTER
// ==================================

letterButton.addEventListener("click", function() {

    document.getElementById("letter").scrollIntoView({
        behavior: "smooth"
    });

});


// ==================================
// 5. BACK TO TOP
// ==================================

backButton.addEventListener("click", function() {

    document.getElementById("home").scrollIntoView({
        behavior: "smooth"
    });

});


// ==================================
// 6. BACKGROUND MUSIC
// ==================================

musicButton.addEventListener("click", async function() {

    try {

        if (birthdayMusic.paused) {

            await birthdayMusic.play();

            musicButton.textContent = "♫ Music: ON";

        } else {

            birthdayMusic.pause();

            musicButton.textContent = "♫ Music: OFF";

        }

    } catch (error) {

        console.error("Music error:", error);

        musicButton.textContent = "Music Error";

    }

});


// ==================================
// 7. GOLDEN PARTICLES
// ==================================

const particles = document.getElementById("particles");

for (let i = 0; i < 35; i++) {

    const particle = document.createElement("div");

    particle.classList.add("particle");

    particle.style.left = Math.random() * 100 + "%";

    particle.style.animationDelay = Math.random() * 8 + "s";

    particle.style.animationDuration =
        (5 + Math.random() * 8) + "s";

    particles.appendChild(particle);

}

console.log("PHAYA Birthday Website Loaded!");
giftBox.addEventListener("click", function() {

    giftBox.textContent = "🎉";

    giftMessage.classList.remove("hidden");

    giftHint.textContent = "YOUR SURPRISE IS READY!";

});

// GIFT OPEN ANIMATION

giftBox.addEventListener("click", function() {

    // Play opening animation
    giftBox.classList.add("opening");

    giftBox.textContent = "✨";

    // Show birthday message
    giftMessage.classList.remove("hidden");

    giftHint.textContent = "YOUR SURPRISE IS READY!";

    // Create golden sparkles
    createSparkles();

    // Remove animation class
    setTimeout(function() {
        giftBox.classList.remove("opening");
    }, 800);

});


// GOLDEN SPARKLE FUNCTION

function createSparkles() {

    for (let i = 0; i < 30; i++) {

        const sparkle = document.createElement("span");

        sparkle.classList.add("sparkle");

        sparkle.textContent = "✦";

        sparkle.style.left = "50%";
        sparkle.style.top = "50%";

        sparkle.style.setProperty(
            "--x",
            (Math.random() - 0.5) * 500 + "px"
        );

        sparkle.style.setProperty(
            "--y",
            (Math.random() - 0.5) * 500 + "px"
        );

        document.body.appendChild(sparkle);

        setTimeout(function() {
            sparkle.remove();
        }, 1500);

    }

}

// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    ".letter-card, .photo-card"
);

const observer = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function(element) {

    observer.observe(element);

});
