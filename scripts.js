
"use strict";

/* ==============================
   CONFIGURATION
================================ */

// Replace this with your own public email address.

const CONFIG = {
    email: "your-email@example.com",

    roles: [
        "a Software Engineering Student.",
        "a Hafiz-e-Quran.",
        "an AI Enthusiast.",
        "an Entrepreneur.",
        "a Student Leader."
    ]
};

document.documentElement.classList.add("js-enabled");

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

/* ==============================
   MOBILE NAVIGATION
================================ */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.innerHTML =
        '<i class="fa-solid fa-bars"></i>';
}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", closeMenu);

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});

/* ==============================
   DARK / LIGHT MODE
================================ */

const themeToggle = document.getElementById("themeToggle");

function readTheme() {
    try {
        return localStorage.getItem("portfolio-theme");
    } catch {
        return null;
    }
}

function applyTheme(theme) {

    const isLight = theme === "light";

    document.body.classList.toggle("light-mode", isLight);

    themeToggle.innerHTML = isLight
        ? '<i class="fa-solid fa-moon"></i>'
        : '<i class="fa-solid fa-sun"></i>';

    themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
    );

}

applyTheme(readTheme() || "dark");

themeToggle.addEventListener("click", () => {

    const nextTheme = document.body.classList.contains("light-mode")
        ? "dark"
        : "light";

    applyTheme(nextTheme);

    try {
        localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
        // Theme still works if browser storage is unavailable.
    }

});

/* ==============================
   TYPING ANIMATION
================================ */

const typingElement = document.getElementById("typing");

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeText() {

    const currentRole = CONFIG.roles[roleIndex];

    if (deleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingElement.textContent = currentRole.substring(
        0,
        characterIndex
    );

    let speed = deleting ? 35 : 75;

    if (!deleting && characterIndex === currentRole.length) {

        deleting = true;
        speed = 1800;

    } else if (deleting && characterIndex === 0) {

        deleting = false;

        roleIndex = (roleIndex + 1) % CONFIG.roles.length;

        speed = 350;

    }

    setTimeout(typeText, speed);

}

if (reducedMotion) {
    typingElement.textContent = CONFIG.roles[0];
} else {
    typeText();
}

/* ==============================
   SCROLL REVEAL ANIMATION
================================ */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.08
        }
    );

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}

/* ==============================
   ANIMATED STATISTICS
================================ */

function animateCounter(element) {

    const target = Number(element.dataset.target);

    const duration = 1200;
    const start = performance.now();

    function update(now) {

        const progress = Math.min(
            (now - start) / duration,
            1
        );

        const value = Math.round(
            target * (1 - Math.pow(1 - progress, 3))
        );

        element.textContent = value;

        if (progress < 1) {
            requestAnimationFrame(update);
        }

    }

    requestAnimationFrame(update);

}

const counters = document.querySelectorAll(".counter");

if ("IntersectionObserver" in window && !reducedMotion) {

    const counterObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                animateCounter(entry.target);

                counterObserver.unobserve(entry.target);

            }

        });

    }, { threshold: 0.5 });

    counters.forEach(counter => {

        counterObserver.observe(counter);

    });

}

/* ==============================
   ANIMATED SKILL BARS
================================ */

const skillBars = document.querySelectorAll(".bar-fill");

if ("IntersectionObserver" in window && !reducedMotion) {

    const skillObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.width =
                    entry.target.dataset.width;

                skillObserver.unobserve(entry.target);

            }

        });

    }, { threshold: 0.3 });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

} else {

    skillBars.forEach(bar => {
        bar.style.width = bar.dataset.width;
    });

}

/* ==============================
   PROJECT FILTERING
================================ */

const filterButtons = document.querySelectorAll(".filter-btn");

const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(item => {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");

        const selectedCategory = button.dataset.filter;

        projectCards.forEach(card => {

            const shouldShow =
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory;

            card.hidden = !shouldShow;

            if (shouldShow) {
                card.classList.add("visible");
            }

        });

    });

    button.setAttribute(
        "aria-pressed",
        String(button.classList.contains("active"))
    );

});

/* ==============================
   PROJECT DETAILS
================================ */

const projectData = {

    transcenda: {

        title: "TRANSCENDA — AI Video Insight System",

        description:
            "TRANSCENDA is an ongoing final-year project designed " +
            "to analyze video content and generate structured learning " +
            "insights. The proposed system uses Whisper for transcription, " +
            "a fine-tuned DistilBERT model for domain classification, " +
            "and generative AI for notes and summaries. Its planned " +
            "classification domains include lectures, news and sports. " +
            "The application architecture includes React.js, Flask and MongoDB."

    },

    network: {

        title: "Network Packet Analyzer",

        description:
            "An academic information security project developed " +
            "to understand network communication and packet structures. " +
            "The project involves parsing Ethernet, IPv4, TCP and UDP " +
            "headers using C and libpcap in an authorized laboratory " +
            "environment."

    }

};

const projectModal = document.getElementById("projectModal");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

document.querySelectorAll(".project-details").forEach(button => {

    button.addEventListener("click", () => {

        const project = projectData[button.dataset.project];

        if (!project) {
            return;
        }

        modalTitle.textContent = project.title;

        modalDescription.textContent = project.description;

        projectModal.showModal();

    });

});

document.getElementById("closeModal").addEventListener("click", () => {

    projectModal.close();

});

projectModal.addEventListener("click", event => {

    if (event.target === projectModal) {

        const bounds = projectModal.getBoundingClientRect();

        const outside =
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom;

        if (outside) {
            projectModal.close();
        }

    }

});

/* ==============================
   SCROLL PROGRESS AND NAVIGATION
================================ */

const progressBar = document.getElementById("progress-bar");

const backToTop = document.getElementById("backToTop");

const sections = document.querySelectorAll("main section[id]");

const navigationLinks = document.querySelectorAll(".nav-links a");

function handleScroll() {

    const scrollTop = window.scrollY;

    const totalHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

    const progress = totalHeight > 0
        ? (scrollTop / totalHeight) * 100
        : 0;

    progressBar.style.width = Math.min(progress, 100) + "%";

    backToTop.classList.toggle("show", scrollTop > 500);

    let currentSection = "home";

    sections.forEach(section => {

        if (scrollTop >= section.offsetTop - 160) {

            currentSection = section.id;

        }

    });

    navigationLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === "#" + currentSection;

        link.classList.toggle("active", isActive);

        if (isActive) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }

    });

}

let scrollScheduled = false;

window.addEventListener("scroll", () => {

    if (!scrollScheduled) {

        scrollScheduled = true;

        requestAnimationFrame(() => {

            handleScroll();

            scrollScheduled = false;

        });

    }

}, { passive: true });

window.addEventListener("resize", handleScroll);

handleScroll();

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "instant" : "smooth"
    });

});

/* ==============================
   CONTACT FORM
================================ */

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

document.getElementById("contactEmail").textContent = CONFIG.email;

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (CONFIG.email === "your-email@example.com") {

        formStatus.textContent =
            "The portfolio owner has not configured a contact email yet.";

        return;

    }

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

        formStatus.textContent =
            "Please complete all required fields.";

        return;

    }

    const emailBody =
        "Name: " + name + "\n" +
        "Email: " + email + "\n\n" +
        message;

    const mailto =
        "mailto:" + CONFIG.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(emailBody);

    formStatus.textContent =
        "Opening your email application. Send the draft from there.";

    window.location.href = mailto;

});

/* ==============================
   AUTOMATIC COPYRIGHT YEAR
================================ */

document.getElementById("year").textContent =
    new Date().getFullYear();

