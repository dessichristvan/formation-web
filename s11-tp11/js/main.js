// Ayé Couture : interactions de la page (TP 11)

// ===== 1. Menu burger =====
const boutonMenu = document.querySelector(".header__burger");
const menu = document.querySelector(".header__nav");

function basculerMenu() {
  const estOuvert = menu.classList.toggle("header__nav--ouvert");
  boutonMenu.setAttribute("aria-expanded", estOuvert);
  boutonMenu.textContent = estOuvert ? "Fermer" : "Menu";
}

function fermerMenuApresClic(evenement) {
  if (evenement.target.closest("a") && menu.classList.contains("header__nav--ouvert")) {
    basculerMenu();
  }
}

boutonMenu.addEventListener("click", basculerMenu);
menu.addEventListener("click", fermerMenuApresClic);

// ===== 2. Thème sombre =====
const boutonTheme = document.querySelector(".header__theme");

function basculerTheme() {
  const estSombre = document.body.classList.toggle("theme-sombre");
  boutonTheme.textContent = estSombre ? "Thème clair" : "Thème sombre";
}

boutonTheme.addEventListener("click", basculerTheme);
