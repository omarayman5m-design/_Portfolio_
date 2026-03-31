const mobileToggle = document.getElementById("mobileToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const currentPage = document.body.dataset.page;

function setActiveNavLink() {
  const navItems = document.querySelectorAll("[data-nav]");
  navItems.forEach((item) => {
    if (item.dataset.nav === currentPage) {
      item.classList.add("active");
    }
  });
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.body.classList.add("dark");
    if (themeIcon) themeIcon.textContent = "☀️";
    return;
  }
  document.body.classList.remove("dark");
  if (themeIcon) themeIcon.textContent = "🌙";
}

if (mobileToggle && navLinks) {
  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
}

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
  applyTheme(savedTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isDark = document.body.classList.toggle("dark");
    const nextTheme = isDark ? "dark" : "light";
    localStorage.setItem("portfolio-theme", nextTheme);
    applyTheme(nextTheme);
  });
}

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

setActiveNavLink();

// Back to top button
const backToTopBtn = document.getElementById("backToTop");
if (backToTopBtn) {
  const onScroll = () => {
    if (window.scrollY > 320) {
      backToTopBtn.classList.add("is-visible");
    } else {
      backToTopBtn.classList.remove("is-visible");
    }
  };

  window.addEventListener("scroll", onScroll);

  backToTopBtn.addEventListener("click", () => {
    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReducedMotion) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}

// Projects: full-screen lightbox slider
const lightbox = document.getElementById("projectLightbox");
if (lightbox) {
  const images = Array.from(document.querySelectorAll(".project-card img"));
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = lightbox.querySelector(".lightbox-prev");
  const nextBtn = lightbox.querySelector(".lightbox-next");
  const lightboxImage = lightbox.querySelector(".lightbox-image");
  const lightboxCaption = lightbox.querySelector(".lightbox-caption");

  const projectTitles = images.map((img) => {
    const card = img.closest(".project-card");
    const titleEl = card?.querySelector(".project-content h2");
    return titleEl?.textContent?.trim() || img.alt || "";
  });

  let currentIndex = 0;
  const open = (index) => {
    currentIndex = index;
    lightboxImage.src = images[currentIndex].src;
    lightboxImage.alt = images[currentIndex].alt || projectTitles[currentIndex] || "Project image";
    lightboxCaption.textContent = projectTitles[currentIndex] || "";

    lightbox.classList.add("is-open");
    document.body.classList.add("lightbox-open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  const close = () => {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    lightbox.setAttribute("aria-hidden", "true");
  };

  const showPrev = () => {
    if (images.length === 0) return;
    const nextIndex = (currentIndex - 1 + images.length) % images.length;
    open(nextIndex);
  };

  const showNext = () => {
    if (images.length === 0) return;
    const nextIndex = (currentIndex + 1) % images.length;
    open(nextIndex);
  };

  images.forEach((img, idx) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => open(idx));
  });

  if (closeBtn) closeBtn.addEventListener("click", close);
  if (prevBtn) prevBtn.addEventListener("click", showPrev);
  if (nextBtn) nextBtn.addEventListener("click", showNext);

  // Click outside image closes
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });

  // Keyboard navigation
  window.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });
}

// Hero name typewriter animation
const heroNameEl = document.querySelector(".hero-name");
if (heroNameEl) {
  const fullName = heroNameEl.dataset.fullName || "Omar Ayman Aliwa";
  const highlightWord = "Ayman";
  const highlightStart = fullName.indexOf(highlightWord);
  const highlightEnd = highlightStart + highlightWord.length;

  let index = 0;
  heroNameEl.textContent = "";

  const step = () => {
    if (index > fullName.length) return;

    let html = "";
    for (let i = 0; i < index; i++) {
      const ch = fullName[i];
      if (i === highlightStart) {
        html += '<span class="hero-name-highlight">';
      }
      html += ch === " " ? " " : ch;
      if (i === highlightEnd - 1) {
        html += "</span>";
      }
    }

    heroNameEl.innerHTML = html;
    index += 1;
    if (index <= fullName.length) {
      setTimeout(step, 90);
    }
  };

  step();
}

// Scroll reveal animations
const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
if (!prefersReducedMotion) {
  const revealTargets = document.querySelectorAll(
    ".section-title, .lead, .card, .project-card, .hero-content"
  );

  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    if (!el.getAttribute("data-reveal")) el.setAttribute("data-reveal", "up");
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { root: null, threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));
}


// الاضافات الجديدة
// Contact form: send all submitted data via WhatsApp/SMS link
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameEl = document.getElementById("name");
    const emailEl = document.getElementById("email");
    const messageEl = document.getElementById("message");

    const name = nameEl?.value?.trim() || "";
    const email = emailEl?.value?.trim() || "";
    const message = messageEl?.value?.trim() || "";

    // Change this phone number if needed (keep digits; you can leave it as provided: 01203422161)
    const phone = "01203422161";

    // WhatsApp expects an international format without the leading 0.
    // This assumes the number is Egyptian (so 0xxxx becomes 20xxxx).
    const whatsappNumber = phone.replace(/\D/g, "").replace(/^0/, "20");

    const fullText = [
      "New contact form message:",
      `Name: ${name}`,
      `Email: ${email}`,
      `Message: ${message}`,
    ].join("\n");

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(fullText)}`;
    const smsUrl = `sms:${phone}?body=${encodeURIComponent(fullText)}`;

    // Open WhatsApp by default; if you prefer SMS, replace whatsappUrl with smsUrl below.
    window.open(whatsappUrl, "_blank");
    // window.open(smsUrl, "_blank");
  });
}
