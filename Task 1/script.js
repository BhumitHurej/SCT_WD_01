window.addEventListener("scroll", () => {
  document.getElementById("navbar").style.background =
    window.scrollY > 50 ? "black" : "rgba(255,255,255,0.1)";
});