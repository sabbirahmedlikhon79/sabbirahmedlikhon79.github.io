const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== Mobile navigation toggle =====
const navToggle = document.getElementById("nav-toggle");
const navLinks = document.getElementById("nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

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

// ===== Scroll progress bar + navbar state =====
const navbar = document.getElementById("navbar");
const progressBar = document.getElementById("scroll-progress");

function onScroll() {
  highlightNav();
  if (navbar) navbar.classList.toggle("scrolled", window.pageYOffset > 50);
  if (progressBar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progress = max > 0 ? window.pageYOffset / max : 0;
    progressBar.style.transform = `scaleX(${progress})`;
  }
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ===== Scroll reveal with stagger =====
const revealGroups = [
  ".project-card",
  ".stat-card",
  ".skill-category",
  ".timeline-item",
  ".cert-card",
  ".section-header",
  ".about-text",
  ".contact-info",
];

revealGroups.forEach((selector) => {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add("reveal");
    // Stagger siblings that share a parent
    const siblings = Array.from(el.parentElement.children).filter((c) =>
      c.matches(selector)
    );
    const index = siblings.indexOf(el);
    if (index > 0) el.style.setProperty("--reveal-delay", `${Math.min(index * 0.08, 0.5)}s`);
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// ===== Stat count-up =====
function animateCount(el) {
  const text = el.textContent.trim();
  const match = text.match(/^(\d+)(.*)$/);
  if (!match) return;
  const target = parseInt(match[1], 10);
  const suffix = match[2];
  if (prefersReducedMotion) return;

  const duration = 1200;
  const start = performance.now();

  function tick(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(target * eased) + suffix;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.6 }
);

document.querySelectorAll(".stat-number").forEach((el) => statObserver.observe(el));

// ===== Cursor spotlight on cards =====
if (!prefersReducedMotion) {
  document
    .querySelectorAll(".project-card, .skill-category, .stat-card, .cert-card")
    .forEach((card) => {
      card.classList.add("spotlight");
      card.addEventListener("pointermove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
}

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