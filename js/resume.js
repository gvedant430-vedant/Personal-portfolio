
/* ========================================
   PROFESSIONAL RESUME FUNCTIONALITY
======================================== */

(() => {

    "use strict";


    /* FILE CONFIGURATION */

    const resumeFiles = {

        pdf: "assets/documents/vedant-resume.pdf",

          preview: "assets/images/resume/resume-preview.png",
        downloadName: "Vedant-Gupta-Resume.pdf"

    };


    /* DOM ELEMENTS */

    const downloadButton =
        document.getElementById("resume-download");

    const viewButton =
        document.getElementById("resume-view");

    const availability =
        document.getElementById("resume-availability");

    const fileStatus =
        document.getElementById("resume-file-status");

    const previewImage =
        document.getElementById("resume-preview-image");

    const placeholder =
        document.getElementById("resume-placeholder");

    const dialog =
        document.getElementById("resume-dialog");

    const closeButton =
        document.getElementById("resume-dialog-close");

    const pdfFrame =
        document.getElementById("resume-pdf-frame");

    const dialogImage =
        document.getElementById("resume-dialog-image");

    const dialogMessage =
        document.getElementById("resume-dialog-message");

    const openPdfLink =
        document.getElementById("resume-open-pdf");

    const dialogDownload =
        document.getElementById("resume-dialog-download");


    /* VALIDATION */

    if (
        !downloadButton ||
        !viewButton ||
        !availability ||
        !fileStatus ||
        !previewImage ||
        !placeholder ||
        !dialog ||
        !closeButton ||
        !pdfFrame ||
        !dialogImage ||
        !dialogMessage ||
        !openPdfLink ||
        !dialogDownload
    ) {
        return;
    }


    /* STATE */

    let pdfAvailable = false;

    let previewAvailable = false;

    let lastFocusedElement = null;


    /* CHECK PDF AVAILABILITY */

    async function checkPdfAvailability() {

        try {

            const response = await fetch(
                resumeFiles.pdf,
                {
                    method: "HEAD",
                    cache: "no-cache"
                }
            );

            if (!response.ok) {
                return false;
            }

            const contentType =
                response.headers.get("content-type") || "";

            return (
                contentType.includes("application/pdf") ||
                contentType.includes("application/octet-stream")
            );

        } catch (error) {

            return false;

        }

    }


    /* CHECK PREVIEW IMAGE */

    function checkPreviewAvailability() {

        return new Promise((resolve) => {

            const testImage = new Image();

            testImage.onload = () => resolve(true);

            testImage.onerror = () => resolve(false);

            testImage.src = resumeFiles.preview;

        });

    }


    /* UPDATE RESUME INTERFACE */

    function updateResumeInterface() {

        downloadButton.disabled = !pdfAvailable;

        viewButton.disabled =
            !pdfAvailable && !previewAvailable;


        if (previewAvailable) {

            previewImage.src = resumeFiles.preview;

            previewImage.hidden = false;

            placeholder.hidden = true;

        } else {

            previewImage.hidden = true;

            placeholder.hidden = false;

        }


        if (pdfAvailable) {

            fileStatus.textContent = "PDF Available";

            availability.textContent =
                "Public resume available for viewing and download.";

        } else if (previewAvailable) {

            fileStatus.textContent = "Image Preview";

            availability.textContent =
                "Resume preview available. PDF download coming soon.";

        } else {

            fileStatus.textContent = "Preview Pending";

            availability.textContent =
                "Public resume file will be available soon.";

        }

    }


    /* INITIALIZE RESUME */

    async function initializeResume() {

        const results = await Promise.all([

            checkPdfAvailability(),

            checkPreviewAvailability()

        ]);

        pdfAvailable = results[0];

        previewAvailable = results[1];

        updateResumeInterface();

    }


    /* DOWNLOAD RESUME */

    function downloadResume() {

        if (!pdfAvailable) {
            return;
        }

        const link = document.createElement("a");

        link.href = resumeFiles.pdf;

        link.download = resumeFiles.downloadName;

        document.body.appendChild(link);

        link.click();

        link.remove();

    }


    /* OPEN RESUME PREVIEW */

    function openResume() {

        if (!pdfAvailable && !previewAvailable) {
            return;
        }

        if (typeof dialog.showModal !== "function") {

            window.open(
                pdfAvailable
                    ? resumeFiles.pdf
                    : resumeFiles.preview,
                "_blank",
                "noopener,noreferrer"
            );

            return;

        }

        if (dialog.open) {
            return;
        }

        lastFocusedElement = document.activeElement;


        /* RESET PREVIEW */

        pdfFrame.hidden = true;

        dialogImage.hidden = true;

        openPdfLink.hidden = true;

        dialogDownload.hidden = true;


        /* PDF PREVIEW */

        if (pdfAvailable) {

            pdfFrame.src = resumeFiles.pdf;

            pdfFrame.hidden = false;

            openPdfLink.href = resumeFiles.pdf;

            openPdfLink.hidden = false;

            dialogDownload.href = resumeFiles.pdf;

            dialogDownload.hidden = false;

            dialogMessage.textContent =
                "If the PDF preview does not display, " +
                "use the Open PDF button below.";

        } else if (previewAvailable) {

            dialogImage.src = resumeFiles.preview;

            dialogImage.hidden = false;

            dialogMessage.textContent =
                "Image preview only. PDF download is not yet available.";

        }


        /* SHOW DIALOG */

        dialog.showModal();

        document.body.classList.add(
            "resume-dialog-open"
        );

        dialog.scrollTop = 0;

        closeButton.focus();

    }


    /* EVENT LISTENERS */

    downloadButton.addEventListener(
        "click",
        downloadResume
    );

    viewButton.addEventListener(
        "click",
        openResume
    );

    closeButton.addEventListener(
        "click",
        () => dialog.close()
    );


    /* BACKDROP CLICK */

    dialog.addEventListener("click", (event) => {

        if (event.target !== dialog) {
            return;
        }

        const rect = dialog.getBoundingClientRect();

        const outside =
            event.clientX < rect.left ||
            event.clientX > rect.right ||
            event.clientY < rect.top ||
            event.clientY > rect.bottom;

        if (outside) {

            dialog.close();

        }

    });


    /* IMAGE ERROR FALLBACK */

    previewImage.addEventListener("error", () => {

        previewAvailable = false;

        updateResumeInterface();

    });


    /* CLOSE DIALOG CLEANUP */

    dialog.addEventListener("close", () => {

        document.body.classList.remove(
            "resume-dialog-open"
        );

        pdfFrame.removeAttribute("src");

        dialogImage.removeAttribute("src");

        if (lastFocusedElement) {

            lastFocusedElement.focus({
                preventScroll: true
            });

        }

        lastFocusedElement = null;

    });


    /* START */

    initializeResume();

})();
