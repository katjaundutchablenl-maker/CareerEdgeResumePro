// ==========================================
// CAREEREDGE RESUMEPRO
// MAIN JAVASCRIPT
// ==========================================


// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {

    mainNav.classList.toggle("nav-active");

    menuToggle.classList.toggle("menu-active");

});


// CLOSE MOBILE MENU AFTER CLICKING A LINK

const navLinks = document.querySelectorAll(".main-nav a");

navLinks.forEach((link) => {

    link.addEventListener("click", () => {

        mainNav.classList.remove("nav-active");

        menuToggle.classList.remove("menu-active");

    });

});


// HEADER EFFECT WHEN SCROLLING

const siteHeader = document.querySelector(".site-header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        siteHeader.classList.add("header-scrolled");

    } else {

        siteHeader.classList.remove("header-scrolled");

    }

});
// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const backToTop = document.querySelector("#backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});
// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", async (event) => {

    // Stop the page from refreshing
    event.preventDefault();


    // Get the submit button

    const submitButton = contactForm.querySelector(".form-submit");

    const originalButtonText = submitButton.textContent;


    // Change button while sending

    submitButton.disabled = true;

    submitButton.textContent = "Sending Enquiry...";


    // Remove previous messages

    formMessage.classList.remove("success", "error");

    formMessage.textContent = "";


    // Collect information from the form

    const formData = new FormData(contactForm);


    const enquiryData = {

        firstName: formData.get("firstName"),

        lastName: formData.get("lastName"),

        email: formData.get("email"),

        service: formData.get("service"),

        message: formData.get("message"),

        consent: formData.get("consent")

    };


    try {

        // Send enquiry to our backend

        const response = await fetch("/api/contact", {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify(enquiryData)

        });


        const result = await response.json();


        // Check if backend accepted the enquiry

        if (!response.ok) {

            throw new Error(
                result.message || "Unable to submit your enquiry."
            );

        }


        // Show success message

        formMessage.textContent = result.message;

        formMessage.classList.add("success");


        // Clear the form

        contactForm.reset();


    } catch (error) {

        // Show error message

        formMessage.textContent =
            error.message ||
            "Something went wrong. Please try again.";

        formMessage.classList.add("error");

    } finally {

        // Restore the button

        submitButton.disabled = false;

        submitButton.textContent = originalButtonText;

    }

});