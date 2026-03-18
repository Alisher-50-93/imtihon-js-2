const parent = document.getElementById("parent");
const submenu = document.getElementById("submenu");

parent.addEventListener("mouseenter", () => {
  submenu.style.display = "block";
});

parent.addEventListener("mouseleave", () => {
  submenu.style.display = "none";
});




var swiper = new Swiper(".mySwiper", {

spaceBetween:30,

autoplay:{
delay:2500
},

pagination:{
el:".swiper-pagination",
clickable:true
},

navigation:{
nextEl:".swiper-button-next",
prevEl:".swiper-button-prev"
}

});

