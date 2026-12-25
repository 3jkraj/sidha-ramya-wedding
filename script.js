// Open temple doors and reveal invitation
const openBtn = document.getElementById("openBtn");
const doors = document.getElementById("doors");
const intro = document.getElementById("intro");

openBtn.addEventListener("click", () => {
    openBtn.disabled = true;
    doors.classList.add("open");
    intro.classList.add("opening");

    setTimeout(() => {
        intro.classList.add("hide");
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, 2200);
});

// Smooth background movement as the hero section is scrolled
const hero = document.querySelector(".hero");

function updateHeroParallax() {
    if (!hero) return;

    const rect = hero.getBoundingClientRect();
    const progress = Math.max(-1, Math.min(1, -rect.top / (rect.height || 1)));
    hero.style.setProperty("--hero-scroll", `${progress * 8}%`);
}

window.addEventListener("scroll", updateHeroParallax, { passive: true });
updateHeroParallax();

// Countdown timer
// Set your wedding date and local time here
const weddingDate = new Date("2027-02-14T10:30:00+05:30").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.querySelector(".countdown-section h2").innerText =
            "The Wedding Celebration Has Begun!";
        ["days","hours","minutes","seconds"].forEach(id => {
            document.getElementById(id).innerText = "00";
        });
        return;
    }

    document.getElementById("days").innerText =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").innerText =
        Math.floor((distance / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").innerText =
        Math.floor((distance / (1000 * 60)) % 60);

    document.getElementById("seconds").innerText =
        Math.floor((distance / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

