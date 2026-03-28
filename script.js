const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const themeLabel = document.querySelector(".theme-label");
const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");
const navLinks = document.querySelectorAll(".nav-panel a");
const currentYear = document.getElementById("year");
const revealItems = document.querySelectorAll(".reveal");

const savedTheme = localStorage.getItem("portfolio-theme");
const initialTheme = savedTheme || "light";

document.body.dataset.theme = initialTheme;
updateThemeButton(initialTheme);

themeToggle?.addEventListener("click", () => {
    const nextTheme = document.body.dataset.theme === "dark" ? "light" : "dark";
    document.body.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
    updateThemeButton(nextTheme);
});

navToggle?.addEventListener("click", () => {
    const isOpen = navPanel?.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        navPanel?.classList.remove("is-open");
        navToggle?.setAttribute("aria-expanded", "false");
    });
});

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.16,
        }
    );

    revealItems.forEach((item) => observer.observe(item));
} else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
}

function updateThemeButton(theme) {
    const isDark = theme === "dark";

    if (themeIcon) {
        themeIcon.className = isDark ? "ri-sun-line theme-icon" : "ri-moon-line theme-icon";
    }

    if (themeLabel) {
        themeLabel.textContent = isDark ? "Light Mode" : "Dark Mode";
    }
}
