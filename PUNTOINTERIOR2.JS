// Interactividad básica (ejemplo de menú responsive)
document.addEventListener("DOMContentLoaded", () => {
const menuBtn = document.querySelector(".fa-bars");
const navMenu = document.querySelector(".md\\:flex");

if (menuBtn) {
menuBtn.addEventListener("click", () => {
navMenu.classList.toggle("hidden");
});
}
});