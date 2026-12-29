// ===== Mobile navigation toggle =====
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// Close menu when clicking a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// ===== Active nav link on scroll =====
const sections = document.querySelectorAll("section[id]");
const navItems = document.querySelectorAll(".nav-links a");

function highlightNav() {
  const scrollY = window.pageYOffset;
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const navItem = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navItems.forEach((item) => item.classList.remove("active"));
      if (navItem) navItem.classList.add("active");
    }
  });
}

window.addEventListener("scroll", highlightNav);

// ===== Navbar blur on scroll =====
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.pageYOffset > 50) {
    navbar.style.background = "rgba(11, 13, 16, 0.95)";
  } else {
    navbar.style.background = "rgba(11, 13, 16, 0.8)";
  }
});

// ===== Contact form submission =====
const contactForm = document.querySelector(".contact-form form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  btn.textContent = "Sending…";
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = "Message Sent!";
    btn.style.background = "var(--success)";
    contactForm.reset();
    setTimeout(() => {
      btn.textContent = originalText;
      btn.disabled = false;
      btn.style.background = "";
    }, 2000);
  }, 1200);
});

// ===== Current year in footer =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Reveal animation on scroll =====
const observerOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("revealed");
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll(".project-card, .stat-card, .skill-category, .timeline-item, .cert-card").forEach((el) => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
  observer.observe(el);
});

// Reveal elements already in viewport on load
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".project-card, .stat-card, .skill-category, .timeline-item, .cert-card").forEach((el) => {
    el.classList.add("revealed");
  });
});

