
/* ========================================
   PROFESSIONAL PROJECTS MODULE
======================================== */

(() => {

    "use strict";


    /* ====================================
       01. CENTRALIZED PROJECT DATA
    ==================================== */

    const projectData = {

        portfolio: {

            title: "Personal Portfolio",

            category: "Frontend Development",

            status: "In Progress",

            statusClass: "project-in-progress",

            description:
                "A responsive personal developer " +
                "portfolio designed to showcase Vedant's " +
                "technical skills, academic background, " +
                "projects and software development journey.",

            features: [

                "Responsive HTML and CSS layouts",

                "Reusable CSS design system",

                "Interactive navigation",

                "Hero typing animation",

                "Scroll reveal animations",

                "Project filtering and details dialog",

                "Dark and light theme switching — planned",

                "GitHub Pages deployment — planned"

            ],

            technologies: [

                "HTML5",

                "CSS3",

                "Vanilla JavaScript",

                "Git",

                "GitHub"

            ],

            learning:
                "Strengthening semantic HTML, responsive " +
                "design, CSS architecture, DOM manipulation, " +
                "accessibility and version control.",

            github:
                "https://github.com/gvedant430-vedant/Personal-portfolio",

            demo: null

        },


        instagram: {

            title: "Instagram Clone",

            category: "Frontend Development",

            status: "In Progress",

            statusClass: "project-in-progress",

            description:
                "A React-based frontend project inspired " +
                "by Instagram's user interface. The project " +
                "focuses on component-based development " +
                "and social media interface design.",

            features: [

                "Instagram-inspired interface",

                "Reusable React components",

                "Application routing",

                "Feed and profile layouts — planned scope",

                "Responsive interface — planned scope",

                "Interactive frontend features — planned scope"

            ],

            technologies: [

                "React",

                "Vite",

                "JavaScript",

                "CSS3",

                "React Router"

            ],

            learning:
                "Developing React component architecture, " +
                "frontend routing, reusable UI components " +
                "and responsive interface development.",

            github: null,

            demo: null

        },


        restaurant: {

            title: "Restaurant QR System",

            category: "Full Stack Development",

            status: "Planned",

            statusClass: "project-planned",

            description:
                "A planned full stack application intended " +
                "to help restaurants provide QR-based " +
                "digital menus and manage menu items " +
                "and customer orders.",

            features: [

                "QR-based digital menu access",

                "Restaurant menu management",

                "Food category management",

                "Customer order management",

                "Restaurant administration dashboard",

                "Backend REST API integration",

                "Relational database management"

            ],

            technologies: [

                "HTML5",

                "CSS3",

                "JavaScript",

                "Java",

                "Spring Boot",

                "SQL",

                "REST APIs"

            ],

            learning:
                "Applying future Java full stack knowledge " +
                "to a practical business application, " +
                "including backend development, database " +
                "design and API integration.",

            github: null,

            demo: null

        }

    };


    /* ====================================
       02. DOM ELEMENTS
    ==================================== */

    const projectsSection =
        document.getElementById("projects");

    if (!projectsSection) {
        return;
    }


    const filterButtons =
        projectsSection.querySelectorAll(
            ".filter-btn"
        );

    const projectCards =
        projectsSection.querySelectorAll(
            ".project-card"
        );

    const detailsButtons =
        projectsSection.querySelectorAll(
            ".project-details-btn"
        );

    const projectCount =
        document.getElementById("project-count");

    const emptyState =
        document.getElementById("projects-empty");

    const resetFilterButton =
        document.getElementById(
            "reset-project-filter"
        );


    /* ====================================
       03. DIALOG ELEMENTS
    ==================================== */

    const dialog =
        document.getElementById("project-dialog");

    const closeDialogButton =
        document.getElementById(
            "close-project-dialog"
        );

    const closeFooterButton =
        document.getElementById(
            "dialog-close-footer"
        );

    const dialogTitle =
        document.getElementById(
            "dialog-project-title"
        );

    const dialogCategory =
        document.getElementById(
            "dialog-project-category"
        );

    const dialogStatus =
        document.getElementById(
            "dialog-project-status"
        );

    const dialogDescription =
        document.getElementById(
            "dialog-project-description"
        );

    const dialogFeaturesTitle =
        document.getElementById(
            "dialog-features-title"
        );

    const dialogFeatures =
        document.getElementById(
            "dialog-project-features"
        );

    const dialogTechTitle =
        document.getElementById(
            "dialog-tech-title"
        );

    const dialogTech =
        document.getElementById(
            "dialog-project-tech"
        );

    const dialogLearning =
        document.getElementById(
            "dialog-project-learning"
        );

    const dialogGithub =
        document.getElementById(
            "dialog-github-link"
        );

    const dialogDemo =
        document.getElementById(
            "dialog-demo-link"
        );


    /* Store Previously Focused Element */

    let previousFocusedElement = null;


    /* ====================================
       04. PROJECT FILTERING
    ==================================== */

    function filterProjects(category) {

        let visibleCount = 0;


        projectCards.forEach((card) => {

            const categories =
                (card.dataset.category || "")
                    .split(/\s+/);

            const shouldShow =
                category === "all" ||
                categories.includes(category);


            card.hidden = !shouldShow;


            if (shouldShow) {

                visibleCount++;

                /*
                 * Ensure filtered cards are visible
                 * even if they have not completed
                 * their scroll reveal animation.
                 */

                card.classList.remove(
                    "reveal-pending"
                );

                card.classList.add(
                    "is-visible"
                );

            }

        });


        /* Update Filter Button States */

        filterButtons.forEach((button) => {

            const isActive =
                button.dataset.filter === category;

            button.classList.toggle(
                "active",
                isActive
            );

            button.setAttribute(
                "aria-pressed",
                String(isActive)
            );

        });


        /* Update Accessible Project Count */

        if (projectCount) {

            const label =
                visibleCount === 1
                    ? "project"
                    : "projects";

            projectCount.textContent =
                `Showing ${visibleCount} ${label}`;

        }


        /* Display Empty State */

        if (emptyState) {

            emptyState.hidden =
                visibleCount !== 0;

        }

    }


    /* ====================================
       05. FILTER EVENT LISTENERS
    ==================================== */

    filterButtons.forEach((button) => {

        button.disabled = false;

        button.addEventListener("click", () => {

            filterProjects(
                button.dataset.filter
            );

        });

    });


    /* Reset Filter Button */

    if (resetFilterButton) {

        resetFilterButton.addEventListener(
            "click",
            () => {

                filterProjects("all");

                const allButton =
                    projectsSection.querySelector(
                        '[data-filter="all"]'
                    );

                if (allButton) {
                    allButton.focus();
                }

            }
        );

    }


    /* ====================================
       06. LOAD OPTIONAL PROJECT IMAGES
    ==================================== */

    function initializeProjectImages() {

        const projectImages =
            projectsSection.querySelectorAll(
                ".project-image[data-src]"
            );


        projectImages.forEach((image) => {

            const source = image.dataset.src;

            if (!source) {
                return;
            }


            image.addEventListener(
                "load",
                () => {

                    image.hidden = false;

                    const fallback =
                        image.parentElement.querySelector(
                            ".project-thumbnail-fallback"
                        );

                    if (fallback) {
                        fallback.hidden = true;
                    }

                },
                { once: true }
            );


            image.addEventListener(
                "error",
                () => {

                    image.hidden = true;

                    image.removeAttribute("src");

                },
                { once: true }
            );


            /*
             * The fallback remains visible
             * until the screenshot loads.
             */

            image.src = source;

        });

    }


    /* ====================================
       07. CREATE DYNAMIC LIST ITEMS
    ==================================== */

    function populateList(
        container,
        items,
        className = ""
    ) {

        if (!container) {
            return;
        }


        container.replaceChildren();


        items.forEach((item) => {

            const listItem =
                document.createElement("li");


            listItem.textContent = item;


            if (className) {

                listItem.className = className;

            }


            container.appendChild(listItem);

        });

    }


    /* ====================================
       08. CONFIGURE PROJECT LINKS
    ==================================== */

    function configureLink(link, url) {

        if (!link) {
            return;
        }


        if (!url) {

            link.hidden = true;

            link.removeAttribute("href");

            return;

        }


        link.href = url;

        link.hidden = false;

    }


    /* ====================================
       09. OPEN PROJECT DETAILS
    ==================================== */

    function openProjectDetails(
        projectId,
        triggerButton
    ) {

        const project = projectData[projectId];


        if (!project || !dialog) {
            return;
        }


        if (dialog.open) {
            return;
        }


        previousFocusedElement = triggerButton;


        /* Populate Modal Heading */

        dialogTitle.textContent =
            project.title;

        dialogCategory.textContent =
            project.category;

        dialogStatus.textContent =
            project.status;

        dialogStatus.className =
            `project-status ${project.statusClass}`;


        /* Populate Project Overview */

        dialogDescription.textContent =
            project.description;


        /* Populate Project Features */

        dialogFeaturesTitle.textContent =
            project.status === "Planned"
                ? "Planned Features"
                : "Project Scope";

        populateList(
            dialogFeatures,
            project.features
        );


        /* Populate Technology Stack */

        dialogTechTitle.textContent =
            project.status === "Planned"
                ? "Proposed Technology Stack"
                : "Technology Stack";

        populateList(
            dialogTech,
            project.technologies,
            "badge"
        );


        /* Populate Learning Objectives */

        dialogLearning.textContent =
            project.learning;


        /* Configure Available Links */

        configureLink(
            dialogGithub,
            project.github
        );

        configureLink(
            dialogDemo,
            project.demo
        );


        /* Open Native Modal */

        dialog.showModal();


        /* Prevent Background Scrolling */

        document.body.classList.add(
            "project-dialog-open"
        );


        /* Reset Dialog Scroll Position */

        dialog.scrollTop = 0;


        /* Move Keyboard Focus */

        closeDialogButton.focus();

    }


    /* ====================================
       10. CLOSE PROJECT DETAILS
    ==================================== */

    function closeProjectDetails() {

        if (dialog && dialog.open) {

            dialog.close();

        }

    }


    /* ====================================
       11. INITIALIZE PROJECT DIALOG
    ==================================== */

    function initializeProjectDialog() {

        const requiredElements = [

            dialog,

            closeDialogButton,

            closeFooterButton,

            dialogTitle,

            dialogCategory,

            dialogStatus,

            dialogDescription,

            dialogFeaturesTitle,

            dialogFeatures,

            dialogTechTitle,

            dialogTech,

            dialogLearning,

            dialogGithub,

            dialogDemo

        ];


        if (
            requiredElements.some(
                (element) => !element
            ) ||
            typeof dialog.showModal !== "function"
        ) {

            return;

        }


        /* Enable Details Buttons */

        detailsButtons.forEach((button) => {

            const projectId =
                button.dataset.project;


            if (!projectData[projectId]) {
                return;
            }


            button.disabled = false;


            button.addEventListener(
                "click",
                () => {

                    openProjectDetails(
                        projectId,
                        button
                    );

                }
            );

        });


        /* Close Button Events */

        closeDialogButton.addEventListener(
            "click",
            closeProjectDetails
        );

        closeFooterButton.addEventListener(
            "click",
            closeProjectDetails
        );


        /* Close When Clicking Outside Dialog */

        let pointerStartedOutside = false;


        function isOutsideDialog(event) {

            const rect =
                dialog.getBoundingClientRect();

            return (

                event.clientX < rect.left ||

                event.clientX > rect.right ||

                event.clientY < rect.top ||

                event.clientY > rect.bottom

            );

        }


        dialog.addEventListener(
            "pointerdown",
            (event) => {

                pointerStartedOutside =
                    event.target === dialog &&
                    isOutsideDialog(event);

            }
        );


        dialog.addEventListener(
            "click",
            (event) => {

                if (

                    pointerStartedOutside &&

                    event.target === dialog &&

                    isOutsideDialog(event)

                ) {

                    closeProjectDetails();

                }


                pointerStartedOutside = false;

            }
        );


        /*
         * Native dialog automatically
         * supports the Escape key.
         */


        /* Cleanup After Dialog Closes */

        dialog.addEventListener("close", () => {

            document.body.classList.remove(
                "project-dialog-open"
            );


            if (
                previousFocusedElement &&
                previousFocusedElement.isConnected
            ) {

                previousFocusedElement.focus({
                    preventScroll: true
                });

            }


            previousFocusedElement = null;

        });

    }


    /* ====================================
       12. INITIALIZE PROJECT MODULE
    ==================================== */

    initializeProjectImages();

    initializeProjectDialog();

})();
