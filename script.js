// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const links = document.getElementById("links");

if (menuBtn && links) {
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}
