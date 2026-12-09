document.addEventListener("DOMContentLoaded", () => {
    const welcomeText = document.getElementById("welcome-text");
    const welcomeBanner = document.getElementById("welcome-banner");
    const closeBtn = document.getElementById("close-welcome");

    const hour = new Date().getHours();
    let greeting = "Welcome";

    if (hour < 12) {
        greeting = "Good morning";
    } else if (hour < 18) {
        greeting = "Good afternoon";
    } else {
        greeting = "Good evening";
    }

    welcomeText.textContent = `${greeting}! Thanks for visiting my portfolio — feel free to explore my work.`;

    closeBtn.addEventListener("click", () => {
        welcomeBanner.classList.add("hidden");
        setTimeout(() => {
            welcomeBanner.style.display = "none";
        }, 250);
    });
});