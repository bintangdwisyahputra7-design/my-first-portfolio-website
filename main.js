// Perbaikan: Huruf kecil 'const', bukan 'Const'
const scrollup = document.querySelector(".scroll-up");

window.onscroll = () => {
  if (window.scrollY > 200) {
    scrollup.classList.add("scroll-active");
  } else {
    scrollup.classList.remove("scroll-active");
  }
};
