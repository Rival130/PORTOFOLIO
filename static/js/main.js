(() => {
    "use strict";

    const body = document.body;
    const navToggle = document.querySelector(".nav-toggle");
    const navPanel = document.querySelector("#primary-navigation");
    const themeToggle = document.querySelector(".theme-toggle");
    const scrollTopButton = document.querySelector(".scroll-top");
    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("main section[id]");

    document.querySelectorAll("[data-current-year]").forEach((element) => {
        element.textContent = String(new Date().getFullYear());
    });

    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
        body.dataset.theme = savedTheme;
    }

    const updateThemeButton = () => {
        const isLight = body.dataset.theme === "light";
        themeToggle.setAttribute("aria-label", `Switch to ${isLight ? "dark" : "light"} theme`);
        themeToggle.innerHTML = `<i class="bi bi-${isLight ? "moon" : "sun"}" aria-hidden="true"></i>`;
    };
    updateThemeButton();

    themeToggle.addEventListener("click", () => {
        body.dataset.theme = body.dataset.theme === "light" ? "dark" : "light";
        localStorage.setItem("portfolio-theme", body.dataset.theme);
        updateThemeButton();
    });

    const setNavOpen = (isOpen) => {
        navPanel.classList.toggle("is-open", isOpen);
        navToggle.setAttribute("aria-expanded", String(isOpen));
        navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
        navToggle.innerHTML = `<i class="bi bi-${isOpen ? "x-lg" : "list"}" aria-hidden="true"></i>`;
    };

    navToggle.addEventListener("click", () => {
        setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => setNavOpen(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
            setNavOpen(false);
            navToggle.focus();
        }
    });

    document.addEventListener("click", (event) => {
        const clickPath = event.composedPath();
        if (navToggle.getAttribute("aria-expanded") === "true" &&
            !clickPath.includes(navPanel) &&
            !clickPath.includes(navToggle)) {
            setNavOpen(false);
        }
    });

    const updateScrollTop = () => {
        scrollTopButton.classList.toggle("is-visible", window.scrollY > 450);
    };
    window.addEventListener("scroll", updateScrollTop, { passive: true });
    updateScrollTop();
    scrollTopButton.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    if ("IntersectionObserver" in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                navLinks.forEach((link) => {
                    if (link.hash === `#${entry.target.id}`) {
                        link.setAttribute("aria-current", "location");
                    } else {
                        link.removeAttribute("aria-current");
                    }
                });
            });
        }, { rootMargin: "-30% 0px -60% 0px" });

        sections.forEach((section) => sectionObserver.observe(section));
    }
})();
