
// ================= 1. MOBILE NAVIGATION =================

// Get the menu button
const menuToggle = document.getElementById("menu-toggle");

// Get the navigation links
const navLinks = document.getElementById("nav-links");

// Open and close mobile menu
menuToggle.addEventListener("click", function () {

    navLinks.classList.toggle("show-menu");

    // Update accessibility state
    const isOpen = navLinks.classList.contains("show-menu");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "✕" : "☰";

});


// Close menu after clicking a navigation link
const allNavLinks = document.querySelectorAll(".nav-links a");

allNavLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show-menu");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// ================= 2. ACTIVE NAVIGATION =================

const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", function () {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            currentSection = section.getAttribute("id");

        }

    });

    allNavLinks.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});


// ================= 3. SCROLL REVEAL ANIMATION =================

// Select elements to animate
const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .project-card, .coding-card, .achievement-card, .education-card, .contact-content"
);

// Create an observer
const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            // Stop observing after animation
            observer.unobserve(entry.target);

        }

    });

}, {

    threshold: 0.15

});


// Add reveal class to elements
revealElements.forEach(function (element) {

    element.classList.add("reveal");

    observer.observe(element);

});


// ================= 4. TYPING ANIMATION =================

const typingText = document.getElementById("typing-text");

const roles = [
    "Frontend Developer",
    "Java Programmer",
    "Problem Solver",
    "Web Developer"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (deleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }

    typingText.textContent = currentRole.substring(
        0,
        characterIndex
    );

    let speed = deleting ? 50 : 100;

    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;

        speed = 1500;

    } else if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

        speed = 400;

    }

    setTimeout(typeEffect, speed);

}

// Start typing animation
if (typingText) {

    typeEffect();

}


// ================= 5. CONTACT FORM VALIDATION =================

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", function (event) {

    // Stop normal form submission
    event.preventDefault();

    // Get user input
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check empty fields
    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please fill in all fields.";

        return;

    }


    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";

        return;

    }


    // Create email content
    const mailSubject = encodeURIComponent(subject);

    const mailBody = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );


    // Open email application
    const mailLink =
        "mailto:jeevanvarma738@gmail.com" +
        "?subject=" + mailSubject +
        "&body=" + mailBody;

    formStatus.textContent = "Opening your email application...";

    window.location.href = mailLink;

    // Reset the form
    contactForm.reset();

});
