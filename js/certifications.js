
/* ========================================
   CERTIFICATE DETAILS SYSTEM
======================================== */

(() => {

    "use strict";


    /* CERTIFICATE DATA */

    const certificates = {

        internship: {

            title: "Internship Completion Letter",

            issuer: "OneXtel Limited",

            date: "8 June 2026 – 7 August 2026",

            status: "Completed",

            preview: "SYSTEM ENGINEERING",

            description:
                "Completed a two-month internship " +
                "within the System Engineering team " +
                "at OneXtel Limited.",

            image: "assets/images/certificates/assets/images/certificates/Screenshot 2026-12-28 235249.png"

        },


        java: {

            title: "Java Programming for Beginners",

            issuer: "Simplilearn SkillUp",

            date: "10 April 2026",

            status: "Completed",

            preview: "JAVA PROGRAMMING",

            description:
                "Completed an introductory online " +
                "course in Java programming.",

            image:"assets/images/certificates/assets/images/certificates/Screenshot 2026-12-28 235354.png"

        },


        genai: {

            title: "Generative AI for Beginners",

            issuer: "Online Course — Issuer Pending Confirmation",

            date: "9 April 2026",

            status: "Completed",

            preview: "GENERATIVE AI",

            description:
                "Completed a beginner-level " +
                "course in Generative AI.",

            image: "assets/images/certificates/assets/images/certificates/Screenshot 2026-12-28 235413.png"

        },


        hp: {

            title: "AI for Beginners",

            issuer: "HP LIFE — HP Foundation",

            date: "28 March 2026",

            status: "Completed",

            preview: "ARTIFICIAL INTELLIGENCE",

            description:
                "Studied basic AI concepts, " +
                "the importance of data, business " +
                "applications and ethical considerations.",

            image: "assets/images/certificates/assets/images/certificates/Screenshot 2026-12-28 235337.png"

        },


        fullstack: {

            title: "Java Full Stack Development",

            issuer: "Professional Development Course",

            date: "Currently Pursuing",

            status: "In Progress",

            preview: "FULL STACK DEVELOPMENT",

            description:
                "Currently developing frontend, " +
                "backend and database knowledge. " +
                "Course completion is not yet claimed.",

            image: null

        }

    };


    /* DOM ELEMENTS */

    const modal = document.getElementById(
        "certificate-modal"
    );

    const closeButton = document.getElementById(
        "certificate-modal-close"
    );

    const viewButtons = document.querySelectorAll(
        ".certificate-view"
    );

    const title = document.getElementById(
        "certificate-modal-title"
    );

    const issuer = document.getElementById(
        "certificate-modal-issuer"
    );

    const date = document.getElementById(
        "certificate-modal-date"
    );

    const status = document.getElementById(
        "certificate-modal-status"
    );

    const description = document.getElementById(
        "certificate-modal-description"
    );

    const preview = document.getElementById(
        "certificate-modal-preview"
    );

    const image = document.getElementById(
        "certificate-modal-image"
    );

    const note = document.getElementById(
        "certificate-modal-note"
    );


    /* VALIDATION */

    if (
        !modal ||
        !closeButton ||
        !title ||
        !issuer ||
        !date ||
        !status ||
        !description ||
        !preview ||
        !image ||
        !note ||
        typeof modal.showModal !== "function"
    ) {
        return;
    }


    let lastFocusedButton = null;


    /* OPEN CERTIFICATE MODAL */

    function openCertificate(id, triggerButton) {

        const certificate = certificates[id];

        if (!certificate || modal.open) {
            return;
        }

        lastFocusedButton = triggerButton;


        /* Populate Credential Details */

        title.textContent = certificate.title;

        issuer.textContent = certificate.issuer;

        date.textContent = certificate.date;

        status.textContent = certificate.status;

        description.textContent =
            certificate.description;

        preview.textContent =
            certificate.preview;


        /* Reset Previous Image */

        image.hidden = true;

        image.removeAttribute("src");

        image.alt = "";

        preview.hidden = false;


        /* Optional Public-Safe Certificate Image */

        if (certificate.image) {

            image.alt =
                certificate.title +
                " — redacted certificate preview";

            image.src = certificate.image;

            image.hidden = false;

            preview.hidden = true;

        }


        /* Privacy Information */

        if (certificate.status === "In Progress") {

            note.textContent =
                "This course is currently in progress. " +
                "No completion certificate is claimed.";

        } else {

            note.textContent =
                "Credential details are displayed here. " +
                "Private document identifiers and original " +
                "signed documents are not publicly shared.";

        }


        /* Open Native Dialog */

        modal.showModal();

        document.body.classList.add(
            "certificate-modal-open"
        );

        closeButton.focus();

    }


    /* ENABLE CERTIFICATE BUTTONS */

    viewButtons.forEach((button) => {

        const id = button.dataset.certificate;

        if (!certificates[id]) {
            return;
        }

        button.disabled = false;

        button.addEventListener("click", () => {

            openCertificate(id, button);

        });

    });


    /* CLOSE BUTTON */

    closeButton.addEventListener("click", () => {

        modal.close();

    });


    /* IMAGE ERROR FALLBACK */

    image.addEventListener("error", () => {

        image.hidden = true;

        preview.hidden = false;

    });


    /* BACKDROP CLICK */

    modal.addEventListener("click", (event) => {

        if (event.target !== modal) {
            return;
        }

        const rect = modal.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {
            modal.close();
        }

    });


    /* CLEANUP AND FOCUS RESTORATION */

    modal.addEventListener("close", () => {

        document.body.classList.remove(
            "certificate-modal-open"
        );

        if (lastFocusedButton) {

            lastFocusedButton.focus({
                preventScroll: true
            });

        }

        lastFocusedButton = null;

    });

})();
