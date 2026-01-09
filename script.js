let lastScrollTop = 0;
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    // scroll ke bawah → sembunyi
    navbar.style.top = "-70px";
  } else {
    // scroll ke atas → muncul
    navbar.style.top = "0";
  }

  lastScrollTop = scrollTop;
});