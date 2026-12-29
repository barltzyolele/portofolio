// GOOGLE APPS SCRIPT URL
const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzo8OFIzBzLa129x7x3L0AfD6O1ksuAK7t2-KH2T5HV4qJQx3w-_WL19PTdm_x1h-1h/exec";

// ==============================
// MOBILE MENU
// ==============================
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// ==============================
// ACTIVE NAVBAR
// ==============================
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".nav-menu a");

function updateActiveMenu() {
  let current = "home";

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", updateActiveMenu);
updateActiveMenu();

// ==============================
// PROJECT FILTER
// ==============================
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    projectCards.forEach((card) => {
      const category = card.dataset.category;

      card.classList.toggle("hide", filter !== "all" && category !== filter);
    });
  });
});

// ==============================
// SCROLL REVEAL
// ==============================
const sectionsToReveal = document.querySelectorAll(".panel");
if ("IntersectionObserver" in window) {
  document.body.classList.add("reveal-ready");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 },
  );
  sectionsToReveal.forEach((section) => observer.observe(section));
}
// ==============================
// BACK TO TOP
// ==============================
const backToTop = document.createElement("button");

backToTop.className = "back-to-top";
backToTop.textContent = "↑";
backToTop.setAttribute("aria-label", "Kembali ke atas");

document.body.appendChild(backToTop);

window.addEventListener("scroll", () => {
  backToTop.classList.toggle("show", window.scrollY > 400);
});

backToTop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

const lightbox = document.createElement("div");
lightbox.className = "image-lightbox";

lightbox.innerHTML = `
  <button class="lightbox-close" aria-label="Tutup">&times;</button>
  <img src="" alt="Project Preview">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeLightbox = lightbox.querySelector(".lightbox-close");

// Klik gambar project
document.querySelector(".project-container").addEventListener("click", (e) => {
  const image = e.target.closest(".project-image img");

  if (!image) return;

  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;

  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
});

// Tutup preview
function hideLightbox() {
  lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

// Tombol X
closeLightbox.addEventListener("click", hideLightbox);

// Klik area luar gambar
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) {
    hideLightbox();
  }
});

// Tombol Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("active")) {
    hideLightbox();
  }
});
document.querySelectorAll('a[href="#home"]').forEach((button) => {
  button.addEventListener("click", function (e) {
    e.preventDefault();

    document.querySelector("#home").scrollIntoView({
      behavior: "smooth",
    });
  });
});
