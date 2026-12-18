// Mobile menu toggle
const menuBtn = document.getElementById("menu-btn");
const links = document.getElementById("links");

if (menuBtn && links) {
  menuBtn.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}

// Item filter
const filters = document.querySelectorAll(".filter");
const items = document.querySelectorAll(".item");

filters.forEach((btn) => {
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const cat = btn.dataset.cat;
    items.forEach((item) => {
      item.style.display = cat === "all" || item.dataset.cat === cat ? "block" : "none";
    });
  });
});

// Simple form validation
const form = document.getElementById("order-form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const note = document.getElementById("note").value.trim();

    document.getElementById("name-err").textContent = "";
    document.getElementById("phone-err").textContent = "";
    document.getElementById("note-err").textContent = "";
    document.getElementById("status").textContent = "";

    let valid = true;

    if (!name) {
      document.getElementById("name-err").textContent = "Enter your name.";
      valid = false;
    }

    if (phone.length < 7) {
      document.getElementById("phone-err").textContent = "Enter a valid phone number.";
      valid = false;
    }

    if (!note) {
      document.getElementById("note-err").textContent = "Tell us what you need.";
      valid = false;
    }

    if (valid) {
      document.getElementById("status").textContent = "Got it. We'll call you shortly.";
      form.reset();
    }
  });
}
