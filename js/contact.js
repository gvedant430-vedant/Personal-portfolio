
/* ========================================
   PROFESSIONAL CONTACT FUNCTIONALITY
======================================== */

(() => {

    "use strict";


    /* ====================================
       CONFIGURATION
    ===================================== */

    const contactConfig = {

        endpoint: "",

        linkedinUrl: "",

        maxMessageLength: 1000,

        minMessageLength: 20,

        requestTimeout: 15000

    };


    /* ====================================
       DOM ELEMENTS
    ===================================== */

    const form =
        document.getElementById("contact-form");

    const nameInput =
        document.getElementById("contact-name");

    const emailInput =
        document.getElementById("contact-email");

    const subjectInput =
        document.getElementById("contact-subject");

    const messageInput =
        document.getElementById("contact-message");

    const honeypot =
        document.getElementById("contact-website");

    const messageCounter =
        document.getElementById("message-counter");

    const submitButton =
        document.getElementById("contact-submit");

    const submitText =
        document.getElementById("contact-submit-text");

    const sendIcon =
        document.getElementById("contact-send-icon");

    const spinner =
        document.getElementById("contact-spinner");

    const formStatus =
        document.getElementById("form-status");

    const linkedinLink =
        document.getElementById("contact-linkedin");

    const linkedinPending =
        document.getElementById("linkedin-pending");


    /* CHECK REQUIRED ELEMENTS */

    if (
        !form ||
        !nameInput ||
        !emailInput ||
        !subjectInput ||
        !messageInput ||
        !honeypot ||
        !messageCounter ||
        !submitButton ||
        !submitText ||
        !sendIcon ||
        !spinner ||
        !formStatus
    ) {
        return;
    }


    /* ====================================
       FORM STATE
    ===================================== */

    let isSubmitting = false;

    const fields = [
        nameInput,
        emailInput,
        subjectInput,
        messageInput
    ];


    const errorElements = new Map([

        [
            nameInput,
            document.getElementById("name-error")
        ],

        [
            emailInput,
            document.getElementById("email-error")
        ],

        [
            subjectInput,
            document.getElementById("subject-error")
        ],

        [
            messageInput,
            document.getElementById("message-error")
        ]

    ]);


    /* ====================================
       ENDPOINT VALIDATION
    ===================================== */

    function isEndpointConfigured() {

        return /^https:\/\/formspree\.io\/f\/[a-zA-Z0-9]+$/
            .test(contactConfig.endpoint);

    }


    /* ====================================
       LINKEDIN CONFIGURATION
    ===================================== */

    function initializeLinkedIn() {

        if (!linkedinLink || !linkedinPending) {
            return;
        }

        try {

            const url = new URL(
                contactConfig.linkedinUrl
            );

            const validLinkedIn =
                url.protocol === "https:" &&
                (
                    url.hostname === "www.linkedin.com" ||
                    url.hostname === "linkedin.com"
                ) &&
                /^\/in\/[^/]+\/?$/.test(url.pathname);

            if (!validLinkedIn) {
                return;
            }

            linkedinLink.href = url.href;

            linkedinLink.hidden = false;

            linkedinPending.hidden = true;

        } catch (error) {

            // No valid profile URL configured.

        }

    }


    /* ====================================
       STATUS MESSAGES
    ===================================== */

    function setStatus(message, type = "") {

        formStatus.classList.remove(
            "is-success",
            "is-error",
            "is-loading"
        );

        formStatus.textContent = message;

        if (type) {

            formStatus.classList.add(
                `is-${type}`
            );

        }

    }


    /* ====================================
       CHARACTER COUNTER
    ===================================== */

    function updateCharacterCounter() {

        const length = messageInput.value.length;

        const maximum =
            contactConfig.maxMessageLength;

        messageCounter.textContent =
            `${length} / ${maximum}`;

        messageCounter.classList.toggle(
            "near-limit",
            length >= maximum * 0.9 &&
            length < maximum
        );

        messageCounter.classList.toggle(
            "at-limit",
            length >= maximum
        );

    }


    /* ====================================
       FIELD ERROR HANDLING
    ===================================== */

    function setFieldError(field, message) {

        const errorElement =
            errorElements.get(field);

        field.setAttribute(
            "aria-invalid",
            "true"
        );

        if (errorElement) {

            errorElement.textContent = message;

        }

    }


    function clearFieldError(field) {

        const errorElement =
            errorElements.get(field);

        field.removeAttribute("aria-invalid");

        if (errorElement) {

            errorElement.textContent = "";

        }

    }


    /* ====================================
       INDIVIDUAL FIELD VALIDATION
    ===================================== */

    function validateField(field) {

        const value = field.value.trim();

        let errorMessage = "";


        /* NAME VALIDATION */

        if (field === nameInput) {

            if (!value) {

                errorMessage =
                    "Please enter your name.";

            } else if (value.length < 2) {

                errorMessage =
                    "Name must contain at least 2 characters.";

            } else if (value.length > 80) {

                errorMessage =
                    "Name must not exceed 80 characters.";

            }

        }


        /* EMAIL VALIDATION */

        if (field === emailInput) {

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!value) {

                errorMessage =
                    "Please enter your email address.";

            } else if (
                !emailPattern.test(value) ||
                field.validity.typeMismatch ||
                value.length > 254
            ) {

                errorMessage =
                    "Please enter a valid email address.";

            }

        }


        /* SUBJECT VALIDATION */

        if (field === subjectInput) {

            const validOption = Array.from(
                subjectInput.options
            ).some(option =>

                !option.disabled &&
                option.value === value

            );

            if (!value || !validOption) {

                errorMessage =
                    "Please select a subject.";

            }

        }


        /* MESSAGE VALIDATION */

        if (field === messageInput) {

            if (!value) {

                errorMessage =
                    "Please enter your message.";

            } else if (
                value.length <
                contactConfig.minMessageLength
            ) {

                errorMessage =
                    "Message must contain at least 20 characters.";

            } else if (
                field.value.length >
                contactConfig.maxMessageLength
            ) {

                errorMessage =
                    "Message must not exceed 1000 characters.";

            }

        }


        /* DISPLAY VALIDATION RESULT */

        if (errorMessage) {

            setFieldError(
                field,
                errorMessage
            );

            return false;

        }

        clearFieldError(field);

        return true;

    }


    /* ====================================
       COMPLETE FORM VALIDATION
    ===================================== */

    function validateForm() {

        let firstInvalidField = null;

        fields.forEach(field => {

            const valid = validateField(field);

            if (!valid && !firstInvalidField) {

                firstInvalidField = field;

            }

        });

        if (firstInvalidField) {

            firstInvalidField.focus();

            return false;

        }

        return true;

    }


    /* ====================================
       LOADING STATE
    ===================================== */

    function setLoading(loading) {

        isSubmitting = loading;

        submitButton.disabled =
            loading || !isEndpointConfigured();

        form.setAttribute(
            "aria-busy",
            String(loading)
        );

        spinner.hidden = !loading;

        sendIcon.hidden = loading;

        submitText.textContent = loading
            ? "Sending Message..."
            : "Send Message";

        fields.forEach(field => {

            field.disabled = loading;

        });

    }


    /* ====================================
       RESET FORM
    ===================================== */

    function resetContactForm() {

        form.reset();

        fields.forEach(field => {

            clearFieldError(field);

        });

        updateCharacterCounter();

    }


    /* ====================================
       SUBMIT CONTACT FORM
    ===================================== */

    async function handleSubmit(event) {

        event.preventDefault();


        /* PREVENT DUPLICATE SUBMISSIONS */

        if (isSubmitting) {
            return;
        }


        /* CHECK FORM CONFIGURATION */

        if (!isEndpointConfigured()) {

            setStatus(
                "Message delivery is not configured yet.",
                "error"
            );

            return;

        }


        /* HONEYPOT SPAM CHECK */

        if (honeypot.value.trim()) {

            setStatus(
                "Unable to submit this message.",
                "error"
            );

            return;

        }


        /* VALIDATE ALL FIELDS */

        if (!validateForm()) {

            setStatus(
                "Please correct the highlighted fields.",
                "error"
            );

            return;

        }


        /* PREPARE FORM DATA */

        const formData = new FormData(form);

        formData.set(
            "name",
            nameInput.value.trim()
        );

        formData.set(
            "email",
            emailInput.value.trim()
        );

        formData.set(
            "message",
            messageInput.value.trim()
        );


        /* REQUEST TIMEOUT */

        const controller = new AbortController();

        const timeoutId = window.setTimeout(

            () => controller.abort(),

            contactConfig.requestTimeout

        );


        /* START LOADING */

        setLoading(true);

        setStatus(
            "Submitting your message...",
            "loading"
        );


        try {

            /* SEND MESSAGE TO FORMSPREE */

            const response = await fetch(

                contactConfig.endpoint,

                {

                    method: "POST",

                    body: formData,

                    headers: {

                        Accept: "application/json"

                    },

                    signal: controller.signal

                }

            );


            /* SUCCESSFUL SERVER RESPONSE */

            if (response.ok) {

                resetContactForm();

                setStatus(
                    "Thank you! Your message was submitted successfully.",
                    "success"
                );

                return;

            }


            /* RATE LIMIT ERROR */

            if (response.status === 429) {

                setStatus(
                    "Too many requests. Please try again later.",
                    "error"
                );

                return;

            }


            /* SERVER ERROR */

            if (response.status >= 500) {

                setStatus(
                    "The message service is temporarily unavailable. Please try again later.",
                    "error"
                );

                return;

            }


            /* OTHER SUBMISSION ERRORS */

            setStatus(
                "Your message could not be submitted. Please check your information and try again.",
                "error"
            );

        } catch (error) {


            /* TIMEOUT ERROR */

            if (error.name === "AbortError") {

                setStatus(
                    "The request timed out. Submission could not be confirmed. Please try again later.",
                    "error"
                );

            } else {


                /* NETWORK ERROR */

                setStatus(
                    "Submission could not be confirmed. Please check your internet connection.",
                    "error"
                );

            }

        } finally {

            window.clearTimeout(timeoutId);

            setLoading(false);

        }

    }


    /* ====================================
       FIELD EVENT LISTENERS
    ===================================== */

    fields.forEach(field => {


        /* VALIDATE WHEN LEAVING FIELD */

        field.addEventListener("blur", () => {

            if (!isSubmitting) {

                validateField(field);

            }

        });


        /* UPDATE EXISTING ERRORS */

        field.addEventListener("input", () => {

            if (
                field.getAttribute("aria-invalid")
                === "true"
            ) {

                validateField(field);

            }

            if (!isSubmitting) {

                setStatus("");

            }

        });

    });


    /* SUBJECT CHANGE */

    subjectInput.addEventListener(
        "change",
        () => validateField(subjectInput)
    );


    /* LIVE CHARACTER COUNTER */

    messageInput.addEventListener(
        "input",
        updateCharacterCounter
    );


    /* FORM SUBMISSION */

    form.addEventListener(
        "submit",
        handleSubmit
    );


    /* ====================================
       INITIALIZE CONTACT SECTION
    ===================================== */

    function initializeContact() {

        initializeLinkedIn();

        updateCharacterCounter();

        if (isEndpointConfigured()) {

            submitButton.disabled = false;

            setStatus("");

        } else {

            submitButton.disabled = true;

            setStatus(
                "Message delivery is not configured yet."
            );

        }

    }


    initializeContact();

})();
