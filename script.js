// Mobile nav toggle
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("header nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

// Lightbox full-size preview (event delegation)
document.addEventListener("click", (e) => {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  if (e.target.closest("#lightboxClose") && lightbox) {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxImg) lightboxImg.src = "";
    return;
  }

  if (lightbox && e.target === lightbox) {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxImg) lightboxImg.src = "";
    return;
  }

  const card = e.target.closest(".gallery-item");
  if (!card || !lightbox || !lightboxImg) return;

  const img = card.querySelector("img");
  const fullSrc = card.getAttribute("data-full") || (img && img.getAttribute("src"));
  const title =
    card.getAttribute("data-title") ||
    (img && img.getAttribute("alt")) ||
    "";

  if (!fullSrc) return;
  lightboxImg.src = fullSrc;
  lightboxImg.alt = title;
  if (lightboxCaption) lightboxCaption.textContent = title;
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
});

document.addEventListener("keydown", (e) => {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  if (e.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    if (lightboxImg) lightboxImg.src = "";
  }
});
