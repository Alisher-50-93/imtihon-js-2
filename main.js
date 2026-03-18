const parent = document.getElementById("parent");
const submenu = document.getElementById("submenu");

parent.addEventListener("mouseenter", () => {
  submenu.style.display = "block";
});

parent.addEventListener("mouseleave", () => {
  submenu.style.display = "none";
});