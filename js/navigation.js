
"use strict";

/* ========================================
   NAVIGATION FUNCTIONALITY
======================================== */

(() => {

    /* Select HTML Elements */

    const header = document.getElementById("header");

    const navigation =
        document.getElementById("navigation");

    const menuToggle =
        document.getElementById("menu-toggle");

    const navLinks =
        document.querySelectorAll(".nav-link");

    const mobileQuery =
        window.matchMedia("(max-width: 900px)");


    /* Check Required Elements */

    if (!header || !navigation || !menuToggle) {
        return;
    }


    /* ====================================
       OPEN AND CLOSE MOBILE MENU
    ==================================== */

    function setMenuState(isOpen) {

        navigation.classList.toggle(
            "is-open",
            isOpen
        );

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    }


    /* Enable JavaScript Navigation */

    header.classList.add("nav-ready");

    menuToggle.disabled = false;


    /* Toggle Menu on Button Click */

    menuToggle.addEventListener("click", () => {

        const isOpen =
            menuToggle.getAttribute(
                "aria-expanded"
            ) === "true";

        setMenuState(!isOpen);

    });


    /* ====================================
       NAVIGATION LINK CLICK
    ==================================== */

    navLinks.forEach((link) => {

        link.addEventListener("click", () => {

            if (mobileQuery.matches) {

                setMenuState(false);

                const target = document.getElementById(
                    link.hash.slice(1)
                );

                if (target) {

                    target.setAttribute(
                        "tabindex",
                        "-1"
                    );

                    target.focus({
                        preventScroll: true
                    });

                }

            }

        });

    });


    /* ====================================
       CLOSE MENU ON OUTSIDE CLICK
    ==================================== */

    document.addEventListener("click", (event) => {

        if (!header.contains(event.target)) {

            setMenuState(false);

        }

    });


    /* ====================================
       KEYBOARD ACCESSIBILITY
    ==================================== */

    document.addEventListener("keydown", (event) => {

        const isOpen =
            menuToggle.getAttribute(
                "aria-expanded"
            ) === "true";

        if (event.key === "Escape" && isOpen) {

            setMenuState(false);

            menuToggle.focus();

        }

    });


    /* ====================================
       RESPONSIVE MENU RESET
    ==================================== */

    mobileQuery.addEventListener("change", () => {

        setMenuState(false);

    });


    /* ====================================
       ACTIVE NAVIGATION ON SCROLL
    ==================================== */

    function updateActiveLink() {

        let currentLink = navLinks[0];

        const offset = header.offsetHeight + 80;

        navLinks.forEach((link) => {

            const section = document.getElementById(
                link.hash.slice(1)
            );

            if (
                section &&
                section.getBoundingClientRect().top
                    <= offset
            ) {

                currentLink = link;

            }

        });

        navLinks.forEach((link) => {

            const isActive = link === currentLink;

            link.classList.toggle(
                "active",
                isActive
            );

            if (isActive) {

                link.setAttribute(
                    "aria-current",
                    "location"
                );

            } else {

                link.removeAttribute(
                    "aria-current"
                );

            }

        });

    }


    /* ====================================
       HEADER SCROLL EFFECT
    ==================================== */

    function handleScroll() {

        header.classList.toggle(
            "scrolled",
            window.scrollY > 20
        );

        updateActiveLink();

    }

    window.addEventListener(
        "scroll",
        handleScroll,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        handleScroll
    );


    /* Initial State */

    handleScroll();

})();
