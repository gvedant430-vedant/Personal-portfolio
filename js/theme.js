
/* ========================================
   DARK / LIGHT THEME MANAGEMENT
======================================== */

(() => {
    "use strict";

    const STORAGE_KEY = "vedant-portfolio-theme";

    const root = document.documentElement;

    const systemQuery = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let preference = null;
    let currentTheme;
    let transitionTimer;

    let themeToggle;
    let systemButton;
    let themeStatus;

    // Validate theme

    function isValidTheme(theme) {
        return theme === "dark" || theme === "light";
    }

    // Read saved preference

    function getSavedTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            return isValidTheme(saved) ? saved : null;
        } catch {
            return null;
        }
    }

    // Detect system theme

    function getSystemTheme() {
        return systemQuery.matches ? "dark" : "light";
    }

    // Save or remove preference

    function savePreference(theme) {
        try {
            if (theme === null) {
                localStorage.removeItem(STORAGE_KEY);
            } else {
                localStorage.setItem(STORAGE_KEY, theme);
            }

            return true;
        } catch {
            return false;
        }
    }

    // Update button accessibility

    function updateControls() {
        if (themeToggle) {
            const nextTheme =
                currentTheme === "dark" ? "light" : "dark";

            const label = `Switch to ${nextTheme} theme`;

            themeToggle.setAttribute("aria-label", label);
            themeToggle.title = label;
        }

        if (systemButton) {
            systemButton.setAttribute(
                "aria-pressed",
                String(preference === null)
            );
        }
    }

    // Apply theme

    function applyTheme(theme, animate = false) {
        if (!isValidTheme(theme)) return;

        if (
            animate &&
            !motionQuery.matches &&
            currentTheme !== theme
        ) {
            root.classList.add("theme-transition");

            clearTimeout(transitionTimer);

            transitionTimer = setTimeout(() => {
                root.classList.remove("theme-transition");
            }, 350);
        }

        currentTheme = theme;

        root.setAttribute("data-theme", theme);
        root.style.colorScheme = theme;

        const meta = document.getElementById(
            "theme-color-meta"
        );

        if (meta) {
            meta.content =
                theme === "dark" ? "#0f172a" : "#f8fafc";
        }

        updateControls();
    }

    // Announce theme changes

    function announceTheme(saved = true) {
        if (!themeStatus) return;

        const mode = preference === null
            ? "System preference"
            : "Manual preference";

        themeStatus.textContent =
            `${currentTheme} theme enabled. ${mode}.` +
            (saved ? "" : " Preference could not be saved.");
    }

    // Toggle dark / light

    function toggleTheme() {
        preference =
            currentTheme === "dark" ? "light" : "dark";

        const saved = savePreference(preference);

        applyTheme(preference, true);
        announceTheme(saved);
    }

    // Reset to system preference

    function useSystemTheme() {
        preference = null;

        const saved = savePreference(null);

        applyTheme(getSystemTheme(), true);
        announceTheme(saved);
    }

    // Early initialization
    // Runs before CSS rendering

    preference = getSavedTheme();

    applyTheme(preference ?? getSystemTheme());

    // Initialize controls after HTML is ready

    function initializeControls() {
        themeToggle = document.getElementById("theme-toggle");
        systemButton = document.getElementById("theme-system");
        themeStatus = document.getElementById("theme-status");

        if (themeToggle) {
            themeToggle.disabled = false;

            themeToggle.addEventListener(
                "click",
                toggleTheme
            );
        }

        if (systemButton) {
            systemButton.disabled = false;

            systemButton.addEventListener(
                "click",
                useSystemTheme
            );
        }

        updateControls();

        // Detect system theme changes

        systemQuery.addEventListener("change", () => {
            if (preference === null) {
                applyTheme(getSystemTheme(), true);
                announceTheme();
            }
        });

        // Respect reduced motion

        motionQuery.addEventListener("change", () => {
            if (motionQuery.matches) {
                clearTimeout(transitionTimer);
                root.classList.remove("theme-transition");
            }
        });

        // Synchronize theme across browser tabs

        window.addEventListener("storage", (event) => {
            if (
                event.key === STORAGE_KEY ||
                event.key === null
            ) {
                preference = getSavedTheme();

                applyTheme(
                    preference ?? getSystemTheme(),
                    true
                );

                announceTheme();
            }
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            initializeControls,
            { once: true }
        );
    } else {
        initializeControls();
    }

})();
