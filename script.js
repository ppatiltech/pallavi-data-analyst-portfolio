// Mobile navigation, theme, typing effect, project filters and accessible reveal animations.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("pallavi-portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light-theme");
function updateThemeButton() {
  const light = document.body.classList.contains("light-theme");
  themeToggle.querySelector(".theme-icon").textContent = light ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
}
updateThemeButton();
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  localStorage.setItem("pallavi-portfolio-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
  updateThemeButton();
});

// Typing animation. Reduced-motion users receive a static role.
const roleElement = document.getElementById("typedRole");
const roles = ["Data Analyst", "Power BI Developer", "Python Enthusiast"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  let roleIndex = 0, charIndex = 0, deleting = false;
  function typeRole() {
    const current = roles[roleIndex];
    roleElement.textContent = current.slice(0, charIndex);
    if (!deleting && charIndex < current.length) { charIndex++; setTimeout(typeRole, 95); }
    else if (!deleting) { deleting = true; setTimeout(typeRole, 1250); }
    else if (charIndex > 0) { charIndex--; setTimeout(typeRole, 42); }
    else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(typeRole, 250); }
  }
  typeRole();
}

// Project category filters.
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
filterButtons.forEach(button => button.addEventListener("click", () => {
  filterButtons.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  const filter = button.dataset.filter;
  projectCards.forEach(card => {
    const categories = card.dataset.category.split(" ");
    card.hidden = filter !== "all" && !categories.includes(filter);
  });
}));

// Reveal elements as they enter the viewport.
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reduceMotion) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => observer.observe(item));
} else {
  revealItems.forEach(item => item.classList.add("in-view"));
}

// Back-to-top button and footer year.
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => backTop.classList.toggle("visible", window.scrollY > 500), { passive: true });
backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();

// Front-end-only contact form: validate fields, but do not imply delivery.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  document.getElementById("formFeedback").textContent =
    "Your message is ready, but it has not been sent. Connect a form service (such as Formspree or Netlify Forms) to enable delivery.";
  form.reset();
});