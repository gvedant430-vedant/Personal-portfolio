console.log("Portfolio Javascript Connected Successfully");

/* ========================================
   PROFESSIONAL FOOTER FUNCTIONALITY
======================================== */

(() => {

    "use strict";


    /* ====================================
       DOM ELEMENTS
    ===================================== */

    const currentYear =
        document.getElementById("current-year");

    const backToTop =
        document.getElementById("back-to-top");

    const footerLinkedIn =
        document.getElementById("footer-linkedin");

    const contactLinkedIn =
        document.getElementById("contact-linkedin");

    const homeSection =
        document.getElementById("home");

    const footerTopLink =
        document.querySelector(".footer-top-link");


    /* ====================================
       DYNAMIC COPYRIGHT YEAR
    ===================================== */

    function updateCopyrightYear() {

        if (!currentYear) {
            return;
        }

        currentYear.textContent =
            new Date().getFullYear();

    }


    /* ====================================
       LINKEDIN SYNCHRONIZATION
    ===================================== */

    function synchronizeLinkedIn() {

        if (!footerLinkedIn || !contactLinkedIn) {
            return;
        }

        const profileUrl =
            contactLinkedIn.getAttribute("href");

        if (!profileUrl || contactLinkedIn.hidden) {

            footerLinkedIn.hidden = true;

            footerLinkedIn.removeAttribute("href");

            return;

        }

        try {

            const url = new URL(profileUrl);

            const isValidLinkedIn =
                url.protocol === "https:" &&
                (
                    url.hostname === "linkedin.com" ||
                    url.hostname === "www.linkedin.com"
                ) &&
                /^\/in\/[^/]+\/?$/.test(url.pathname);

            if (!isValidLinkedIn) {

                footerLinkedIn.hidden = true;

                footerLinkedIn.removeAttribute("href");

                return;

            }

            footerLinkedIn.href = url.href;

            footerLinkedIn.hidden = false;

        } catch (error) {

            footerLinkedIn.hidden = true;

            footerLinkedIn.removeAttribute("href");

        }

    }


    /* ====================================
       BACK TO TOP CONFIGURATION
    ===================================== */

    const scrollThreshold = 500;

    const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );

    let scrollUpdatePending = false;


    /* ====================================
       UPDATE BUTTON VISIBILITY
    ===================================== */

    function updateBackToTop() {

        if (!backToTop) {
            return;
        }

        const shouldShow =
            window.scrollY > scrollThreshold;

        backToTop.classList.toggle(
            "is-visible",
            shouldShow
        );

        backToTop.tabIndex =
            shouldShow ? 0 : -1;

        if (shouldShow) {

            backToTop.removeAttribute("aria-hidden");

        } else {

            backToTop.setAttribute(
                "aria-hidden",
                "true"
            );

        }

    }


    /* ====================================
       OPTIMIZED SCROLL EVENT
    ===================================== */

    function handleScroll() {

        if (scrollUpdatePending) {
            return;
        }

        scrollUpdatePending = true;

        window.requestAnimationFrame(() => {

            updateBackToTop();

            scrollUpdatePending = false;

        });

    }


    /* ====================================
       SCROLL TO TOP
    ===================================== */

    function scrollToTop(event) {

        event.preventDefault();

        if (homeSection) {

            if (!homeSection.hasAttribute("tabindex")) {

                homeSection.setAttribute(
                    "tabindex",
                    "-1"
                );

            }

            homeSection.focus({
                preventScroll: true
            });

        }

        window.scrollTo({

            top: 0,

            behavior: motionQuery.matches
                ? "instant"
                : "smooth"

        });

    }


    /* ====================================
       INITIALIZE BACK TO TOP
    ===================================== */

    function initializeBackToTop() {

        if (backToTop) {

            backToTop.hidden = false;

            backToTop.addEventListener(
                "click",
                scrollToTop
            );

            window.addEventListener(
                "scroll",
                handleScroll,
                {
                    passive: true
                }
            );

            updateBackToTop();

        }

        if (footerTopLink) {

            footerTopLink.addEventListener(
                "click",
                scrollToTop
            );

        }

    }


    /* ====================================
       INITIALIZE FOOTER
    ===================================== */

    function initializeFooter() {

        updateCopyrightYear();

        synchronizeLinkedIn();

        initializeBackToTop();

    }


    /* WAIT FOR ALL DEFERRED SCRIPTS */

    if (document.readyState === "complete") {

        initializeFooter();

    } else {

        document.addEventListener(
            "DOMContentLoaded",
            initializeFooter,
            {
                once: true
            }
        );

    }

})();
