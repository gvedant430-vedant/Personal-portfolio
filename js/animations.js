
"use strict";

/* ========================================
   HERO TYPING ANIMATION
======================================== */

(() => {

    /* Select Required Elements */

    const typingText =
        document.getElementById("typing-text");

    const heroRole =
        document.querySelector(".hero-role");


    /* Validate Elements */

    if (!typingText || !heroRole) {
        return;
    }


    /* Reduced Motion Preference */

    const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* Developer Roles */

    const roles = [

        "Java Full Stack Developer in Training",

        "Frontend Development Enthusiast",

        "Aspiring Software Developer",

        "Exploring AI & Automation"

    ];


    /* Animation Configuration */

    const typingSpeed = 65;

    const deletingSpeed = 35;

    const pauseDuration = 1800;


    /* Animation State */

    let roleIndex = 0;

    let charIndex = roles[0].length;

    let isDeleting = true;

    let timerId = null;


    /* ====================================
       TYPING FUNCTION
    ==================================== */

    function typeEffect() {

        const currentRole = roles[roleIndex];

        let nextDelay;


        if (isDeleting) {

            charIndex--;

            typingText.textContent =
                currentRole.substring(0, charIndex);

            nextDelay = deletingSpeed;


            if (charIndex === 0) {

                isDeleting = false;

                roleIndex =
                    (roleIndex + 1) % roles.length;

                nextDelay = 300;

            }

        } else {

            charIndex++;

            typingText.textContent =
                currentRole.substring(0, charIndex);

            nextDelay = typingSpeed;


            if (charIndex === currentRole.length) {

                isDeleting = true;

                nextDelay = pauseDuration;

            }

        }


        timerId = window.setTimeout(
            typeEffect,
            nextDelay
        );

    }


    /* ====================================
       STOP ANIMATION
    ==================================== */

    function stopAnimation() {

        window.clearTimeout(timerId);

        timerId = null;

        heroRole.classList.remove("is-typing");

        typingText.textContent = roles[0];

        roleIndex = 0;

        charIndex = roles[0].length;

        isDeleting = true;

    }


    /* ====================================
       START ANIMATION
    ==================================== */

    function startAnimation() {

        stopAnimation();


        if (
            motionQuery.matches ||
            document.hidden
        ) {
            return;
        }


        heroRole.classList.add("is-typing");

        timerId = window.setTimeout(
            typeEffect,
            pauseDuration
        );

    }


    /* ====================================
       ACCESSIBILITY PREFERENCE CHANGES
    ==================================== */

    motionQuery.addEventListener(
        "change",
        startAnimation
    );


    /* ====================================
       PAUSE WHEN TAB IS NOT VISIBLE
    ==================================== */

    document.addEventListener(
        "visibilitychange",
        () => {

            if (document.hidden) {

                stopAnimation();

            } else {

                startAnimation();

            }

        }
    );


    /* Initialize Animation */

    startAnimation();

})();
/*IIFE KE CLOSING*/



/* ========================================
   REUSABLE SCROLL REVEAL ANIMATION
======================================== */

(() => {

    "use strict";


    /* Select Reveal Elements */

    const revealElements =
        document.querySelectorAll(".reveal");


    /* Validate Elements */

    if (revealElements.length === 0) {
        return;
    }


    /* Check Reduced Motion Preference */

    const motionQuery = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    );


    /* Store Observer Instance */

    let observer = null;


    /* ====================================
       SHOW ALL ELEMENTS
    ==================================== */

    function showAllElements() {

        if (observer) {

            observer.disconnect();

            observer = null;

        }


        revealElements.forEach((element) => {

            element.classList.remove(
                "reveal-pending"
            );

            element.classList.add(
                "is-visible"
            );

        });

    }


    /* ====================================
       INITIALIZE SCROLL REVEAL
    ==================================== */

    function initializeScrollReveal() {

        if (observer) {

            observer.disconnect();

            observer = null;

        }


        /* Accessibility and Browser Support */

        if (
            motionQuery.matches ||
            !("IntersectionObserver" in window)
        ) {

            showAllElements();

            return;

        }


        /* Observer Configuration */

        const observerOptions = {

            root: null,

            rootMargin: "0px",

            threshold: 0.1

        };


        /* Create Intersection Observer */

        observer = new IntersectionObserver(

            (entries, currentObserver) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "is-visible"
                        );


                        /* Animate Only Once */

                        currentObserver.unobserve(
                            entry.target
                        );

                    }

                });

            },

            observerOptions

        );


        /* Observe Each Element */

        revealElements.forEach((element) => {

            if (
                element.classList.contains(
                    "is-visible"
                )
            ) {
                return;
            }


            element.classList.add(
                "reveal-pending"
            );


            observer.observe(element);

        });

    }


    /* ====================================
       ACCESSIBILITY PREFERENCE CHANGES
    ==================================== */

    motionQuery.addEventListener(

        "change",

        initializeScrollReveal

    );


    /* ====================================
       INITIALIZE ANIMATIONS
    ==================================== */

    initializeScrollReveal();

})();
