
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Close navigation" : "Open navigation"
    );
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Theme toggle
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("pallavi-portfolio-theme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
  }

  function updateThemeButton() {
    const light = document.body.classList.contains("light-theme");
    const icon = themeToggle.querySelector(".theme-icon");

    if (icon) icon.textContent = light ? "☾" : "☼";

    themeToggle.setAttribute(
      "aria-label",
      light ? "Switch to dark theme" : "Switch to light theme"
    );
  }

  updateThemeButton();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");

    localStorage.setItem(
      "pallavi-portfolio-theme",
      document.body.classList.contains("light-theme") ? "light" : "dark"
    );

    updateThemeButton();
  });
}

// Typing animation
const roleElement = document.getElementById("typedRole");
const roles = ["Data Analyst", "Power BI Developer", "Python Enthusiast"];
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (roleElement && !reduceMotion) {
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function typeRole() {
    const current = roles[roleIndex];
    roleElement.textContent = current.slice(0, charIndex);

    if (!deleting && charIndex < current.length) {
      charIndex++;
      setTimeout(typeRole, 95);
    } else if (!deleting) {
      deleting = true;
      setTimeout(typeRole, 1250);
    } else if (charIndex > 0) {
      charIndex--;
      setTimeout(typeRole, 42);
    } else {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 250);
    }
  }

  typeRole();
} else if (roleElement) {
  roleElement.textContent = roles[0];
}

// Project filters
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");

    const filter = button.dataset.filter;

    projectCards.forEach(card => {
      const categories = (card.dataset.category || "").split(" ");
      card.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});

// Reveal animations
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("in-view"));
}

// Back to top
const backTop = document.getElementById("backTop");

if (backTop) {
  window.addEventListener(
    "scroll",
    () => backTop.classList.toggle("visible", window.scrollY > 500),
    { passive: true }
  );

  backTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth"
    });
  });
}

// Footer year
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// CONTACT FORM - FORMSPREE EMAIL DELIVERY
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitBtn = document.getElementById("submitBtn");
    const feedback = document.getElementById("formFeedback");

    if (!contactForm.reportValidity()) return;

    if (!contactForm.action.includes("formspree.io/f/")) {
      feedback.textContent = "Please configure your Formspree form endpoint.";
      feedback.style.color = "#ef4444";
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending...";
    }

    feedback.textContent = "Sending your message...";
    feedback.style.color = "";

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: new FormData(contactForm),
        headers: {
          Accept: "application/json"
        }
      });

      const result = await response.json();

      if (response.ok) {
        feedback.textContent =
          "✓ Thank you! Your message has been sent successfully.";
        feedback.style.color = "#22c55e";
        contactForm.reset();
      } else {
        feedback.textContent = result.errors
          ? result.errors.map(error => error.message).join(", ")
          : "Unable to send your message. Please try again.";

        feedback.style.color = "#ef4444";
      }
    } catch (error) {
      feedback.textContent =
        "Network error. Please check your connection and try again.";

      feedback.style.color = "#ef4444";
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Message <span>↗</span>';
      }
    }
  });
}
