
/* ========================================
   ADVANCED NAVIGATION SYSTEM
======================================== */

(() => {

    "use strict";


    /* ====================================
       CONFIGURATION
    ===================================== */

    const CONFIG = {

        mobileBreakpoint: 900,

        headerScrollThreshold: 20,

        sectionOffset: 40

    };


    /* ====================================
       DOM ELEMENTS
    ===================================== */

    const root = document.documentElement;

    const header = document.getElementById("header");

    const navigation =
        document.getElementById("navigation");

    const menuToggle =
        document.getElementById("menu-toggle");

    const progressBar =
        document.getElementById("scroll-progress-bar");


    if (!header || !navigation || !menuToggle) {

        return;

    }


    const navLinks = Array.from(

        navigation.querySelectorAll(
            '.nav-link[href^="#"]'
        )

    );


    /* ====================================
       MEDIA QUERIES
    ===================================== */

    const mobileQuery = window.matchMedia(

        `(max-width: ${CONFIG.mobileBreakpoint}px)`

    );


    const motionQuery = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    );


    /* ====================================
       APPLICATION STATE
    ===================================== */

    let isMenuOpen = false;

    let scrollUpdatePending = false;

    let currentActiveLink = null;

    let headerHeight = 0;


    /* ====================================
       GET LINK TARGET
    ===================================== */

    function getLinkTarget(link) {

        const href = link.getAttribute("href");

        if (!href || href === "#") {

            return null;

        }

        return document.getElementById(

            href.slice(1)

        );

    }


    /* ====================================
       MAP LINKS TO SECTIONS
    ===================================== */

    const sectionEntries = navLinks

        .map(link => ({

            link,

            section: getLinkTarget(link)

        }))

        .filter(entry => entry.section !== null)

        .sort((first, second) => {

            if (first.section === second.section) {

                return 0;

            }

            return first.section.compareDocumentPosition(

                second.section

            ) & Node.DOCUMENT_POSITION_FOLLOWING

                ? -1

                : 1;

        });


    /* ====================================
       UPDATE HEADER HEIGHT
    ===================================== */

    function updateHeaderHeight() {

        const newHeight = Math.ceil(

            header.getBoundingClientRect().height

        );

        if (newHeight === headerHeight) {

            return;

        }

        headerHeight = newHeight;

        root.style.setProperty(

            "--actual-navbar-height",

            `${headerHeight}px`

        );

    }


    /* ====================================
       UPDATE STICKY HEADER
    ===================================== */

    function updateHeaderState() {

        header.classList.toggle(

            "scrolled",

            window.scrollY >
                CONFIG.headerScrollThreshold

        );

    }


    /* ====================================
       SCROLL PROGRESS CALCULATION
    ===================================== */

    function updateScrollProgress() {

        if (!progressBar) {

            return;

        }

        const scrollTop = Math.max(

            0,

            window.scrollY

        );


        const scrollableHeight = Math.max(

            0,

            root.scrollHeight - root.clientHeight

        );


        const progress = scrollableHeight > 0

            ? Math.min(

                1,

                scrollTop / scrollableHeight

            )

            : 0;


        progressBar.style.transform =

            `scaleX(${progress})`;

    }


    /* ====================================
       SET ACTIVE NAVIGATION LINK
    ===================================== */

    function setActiveLink(activeLink) {

        if (currentActiveLink === activeLink) {

            return;

        }

        navLinks.forEach(link => {

            const isActive = link === activeLink;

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

        currentActiveLink = activeLink;

    }


    /* ====================================
       DETECT ACTIVE SECTION
    ===================================== */

    function updateActiveNavigation() {

        if (!sectionEntries.length) {

            return;

        }

        const scrollTop = Math.max(

            0,

            window.scrollY

        );


        const scrollableHeight = Math.max(

            0,

            root.scrollHeight - root.clientHeight

        );


        const activationPoint =

            headerHeight + CONFIG.sectionOffset;


        let activeEntry = sectionEntries[0];


        // At the bottom of the page,
        // activate the final navigation section.

        if (

            scrollableHeight > 0 &&

            scrollTop >= scrollableHeight - 3

        ) {

            setActiveLink(

                sectionEntries[
                    sectionEntries.length - 1
                ].link

            );

            return;

        }


        // Select the last section whose
        // top has crossed the activation point.

        sectionEntries.forEach(entry => {

            const sectionTop =

                entry.section
                    .getBoundingClientRect().top;

            if (sectionTop <= activationPoint) {

                activeEntry = entry;

            }

        });


        setActiveLink(activeEntry.link);

    }


    /* ====================================
       OPTIMIZED SCROLL HANDLING
    ===================================== */

    function updateNavigationState() {

        updateHeaderHeight();

        updateHeaderState();

        updateScrollProgress();

        updateActiveNavigation();

    }


    function scheduleNavigationUpdate() {

        if (scrollUpdatePending) {

            return;

        }

        scrollUpdatePending = true;


        window.requestAnimationFrame(() => {

            try {

                updateNavigationState();

            } finally {

                scrollUpdatePending = false;

            }

        });

    }


    /* ====================================
       MOBILE MENU STATE
    ===================================== */

    function setMenuState(

        open,

        restoreFocus = false

    ) {

        isMenuOpen = Boolean(

            open && mobileQuery.matches

        );


        navigation.classList.toggle(

            "is-open",

            isMenuOpen

        );


        menuToggle.setAttribute(

            "aria-expanded",

            String(isMenuOpen)

        );


        menuToggle.setAttribute(

            "aria-label",

            isMenuOpen

                ? "Close navigation menu"

                : "Open navigation menu"

        );


        if (restoreFocus && mobileQuery.matches) {

            menuToggle.focus({

                preventScroll: true

            });

        }

    }


    /* ====================================
       TOGGLE MOBILE MENU
    ===================================== */

    function toggleMenu() {

        if (!mobileQuery.matches) {

            return;

        }

        setMenuState(!isMenuOpen);


        // Focus the first navigation link
        // when the mobile menu opens.

        if (isMenuOpen) {

            const firstLink = navLinks[0];

            if (firstLink) {

                firstLink.focus({

                    preventScroll: true

                });

            }

        }

    }


    /* ====================================
       CLOSE MOBILE MENU
    ===================================== */

    function closeMenu(restoreFocus = false) {

        setMenuState(false, restoreFocus);

    }


    /* ====================================
       FOCUS SECTION
    ===================================== */

    function focusSection(section) {

        if (!section.hasAttribute("tabindex")) {

            section.setAttribute("tabindex", "-1");

        }

        section.focus({

            preventScroll: true

        });

    }


    /* ====================================
       SMOOTH NAVIGATION
    ===================================== */

    function handleNavigationClick(event) {

        const link = event.currentTarget;


        // Preserve normal browser behavior
        // for modified clicks.

        if (

            event.defaultPrevented ||

            event.ctrlKey ||

            event.metaKey ||

            event.shiftKey ||

            event.altKey ||

            event.button !== 0

        ) {

            return;

        }


        const targetSection = getLinkTarget(link);

        if (!targetSection) {

            return;

        }


        event.preventDefault();


        closeMenu();


        updateHeaderHeight();


        focusSection(targetSection);


        const targetPosition = Math.max(

            0,

            targetSection
                .getBoundingClientRect().top +

            window.scrollY -

            headerHeight

        );


        window.scrollTo({

            top: targetPosition,

            behavior: motionQuery.matches

                ? "instant"

                : "smooth"

        });


        // Update the URL hash without
        // triggering a second scroll.

        const hash = link.getAttribute("href");

        if (window.location.hash !== hash) {

            try {

                window.history.pushState(

                    null,

                    "",

                    hash

                );

            } catch {

                // Navigation still works
                // if history access fails.

            }

        }


        scheduleNavigationUpdate();

    }


    /* ====================================
       OUTSIDE CLICK HANDLING
    ===================================== */

    function handleOutsideClick(event) {

        if (!isMenuOpen) {

            return;

        }

        if (

            navigation.contains(event.target) ||

            menuToggle.contains(event.target)

        ) {

            return;

        }


        const focusInsideMenu =

            navigation.contains(
                document.activeElement
            );


        closeMenu(focusInsideMenu);

    }


    /* ====================================
       KEYBOARD ACCESSIBILITY
    ===================================== */

    function handleKeydown(event) {

        if (

            event.key === "Escape" &&

            isMenuOpen

        ) {

            event.preventDefault();

            closeMenu(true);

        }

    }


    /* ====================================
       CLOSE MENU WHEN FOCUS LEAVES
    ===================================== */

    function handleFocusChange(event) {

        if (!isMenuOpen) {

            return;

        }

        if (

            navigation.contains(event.target) ||

            menuToggle.contains(event.target)

        ) {

            return;

        }

        closeMenu();

    }


    /* ====================================
       RESPONSIVE BREAKPOINT HANDLING
    ===================================== */

    function handleBreakpointChange() {

        const focusInsideMenu =

            navigation.contains(
                document.activeElement
            );


        closeMenu(

            mobileQuery.matches && focusInsideMenu

        );


        scheduleNavigationUpdate();

    }


    /* ====================================
       REGISTER EVENT LISTENERS
    ===================================== */

    function registerEventListeners() {

        menuToggle.addEventListener(

            "click",

            toggleMenu

        );


        navLinks.forEach(link => {

            link.addEventListener(

                "click",

                handleNavigationClick

            );

        });


        window.addEventListener(

            "scroll",

            scheduleNavigationUpdate,

            { passive: true }

        );


        window.addEventListener(

            "resize",

            scheduleNavigationUpdate

        );


        window.addEventListener(

            "load",

            scheduleNavigationUpdate

        );


        window.addEventListener(

            "pageshow",

            scheduleNavigationUpdate

        );


        window.addEventListener(

            "hashchange",

            scheduleNavigationUpdate

        );


        window.addEventListener(

            "popstate",

            scheduleNavigationUpdate

        );


        document.addEventListener(

            "click",

            handleOutsideClick

        );


        document.addEventListener(

            "keydown",

            handleKeydown

        );


        document.addEventListener(

            "focusin",

            handleFocusChange

        );


        if (

            typeof mobileQuery.addEventListener

            === "function"

        ) {

            mobileQuery.addEventListener(

                "change",

                handleBreakpointChange

            );

        } else {

            mobileQuery.addListener(

                handleBreakpointChange

            );

        }

    }


    /* ====================================
       OBSERVE LAYOUT CHANGES
    ===================================== */

    function observeLayoutChanges() {

        if ("ResizeObserver" in window) {

            const observer = new ResizeObserver(

                scheduleNavigationUpdate

            );

            observer.observe(header);

            observer.observe(document.body);

        }


        if (document.fonts && document.fonts.ready) {

            document.fonts.ready.then(

                scheduleNavigationUpdate

            );

        }

    }


    /* ====================================
       INITIALIZE NAVIGATION
    ===================================== */

    function initializeNavigation() {

        header.classList.add("nav-ready");

        menuToggle.disabled = false;

        closeMenu();

        registerEventListeners();

        observeLayoutChanges();

        updateNavigationState();

    }


    /* START APPLICATION */

    initializeNavigation();

})();
