// el año actual en el <span id="anio">
document.addEventListener("DOMContentLoaded", function() {
  const anioSpan = document.getElementById("anio");
  if (anioSpan) {
    anioSpan.textContent = new Date().getFullYear();
  }
});