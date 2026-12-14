const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

nav.addEventListener("click", (e) => {
  if (e.target.tagName === "A") {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }
});

const search = document.getElementById("search");
const works = document.querySelectorAll(".work");

search.addEventListener("input", () => {
  const q = search.value.trim().toLowerCase();
  works.forEach((w) => {
    const match = w.textContent.toLowerCase().includes(q);
    w.classList.toggle("hide", !match);
  });
  if (q) {
    document.getElementById("portfolio").scrollIntoView({ behavior: "smooth" });
  }
});

document.getElementById("year").textContent = new Date().getFullYear();