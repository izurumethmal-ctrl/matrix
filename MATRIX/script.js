const menuIcon = document.getElementById("menuicon");
const nav = document.getElementById("nav");

menuIcon.addEventListener("click", () => {
  nav.classList.toggle("active");
});
