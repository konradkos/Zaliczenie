const toggleMenuEl = document.getElementById("toggle-menu");
const menuEl = document.getElementById("menu");

toggleMenuEl?.addEventListener("click", () => {
  menuEl?.classList.toggle("active");
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024) {
    menuEl?.classList.remove("active");
  }
});


const links = document.querySelectorAll(".navbar__link");

links.forEach(link => {
  link.addEventListener("click", () => {
    menuEl?.classList.remove("active");
  });
});


