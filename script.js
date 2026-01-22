// Valentine’s Day 2026 (Feb = month 1)
const valentinesDate = new Date(2026, 1, 14, 0, 0, 0);

function updateCountdown() {
    const now = new Date();
    const diff = valentinesDate - now;

    if (diff <= 0) {
        const title = document.querySelector(".countdown h2");
        if (title) title.textContent = "Happy Valentine’s Day 2026 💖";
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);


const enterButton = document.getElementById("enterLoveBtn");

if (enterButton) {
    enterButton.addEventListener("click", () => {
        window.location.href = "card.html";
    });
}