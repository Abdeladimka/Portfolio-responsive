const burger = document.getElementById("burger");
const mobileMenu = document.getElementById("mobile-menu");

// Ouvrir/fermer le menu en cliquant sur le burger
burger.addEventListener("click", (event) => {
  mobileMenu.classList.toggle("hidden");
  event.stopPropagation(); // empêche le clic de se propager au document
});

// Fermer le menu si on clique en dehors
document.addEventListener("click", (event) => {
  if (!mobileMenu.classList.contains("hidden") && !mobileMenu.contains(event.target)) {
    mobileMenu.classList.add("hidden");
  }
});
