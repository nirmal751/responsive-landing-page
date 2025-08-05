// Change navbar style on scroll
window.addEventListener("scroll", () => {
  const nav = document.querySelector("header");
  if (window.scrollY > 50) {
    nav.style.background = "#e9f5e9";
    nav.style.boxShadow = "0 3px 10px rgba(0,0,0,0.1)";
  } else {
    nav.style.background = "#fff";
    nav.style.boxShadow = "none";
  }
});