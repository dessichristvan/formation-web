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

// ===== 3. Calculateur de devis =====
const PRIX_EXPRESS = 5000;
const QUANTITE_MIN = 1;
const QUANTITE_MAX = 10;

const listePrestations = document.querySelector("#devis-prestation");
const champQuantite = document.querySelector("#devis-quantite");
const caseExpress = document.querySelector("#devis-express");
const montantDevis = document.querySelector(".devis__montant");

function formaterPrix(montant) {
  return `${montant.toLocaleString("fr-FR")} F CFA`;
}

function lireQuantite() {
  const quantite = Math.round(Number(champQuantite.value));
  if (champQuantite.value === "" || !Number.isFinite(quantite)) {
    return QUANTITE_MIN;
  }
  return Math.min(Math.max(quantite, QUANTITE_MIN), QUANTITE_MAX);
}

function calculerDevis() {
  const prixUnitaire = Number(listePrestations.value);
  const quantite = lireQuantite();
  if (champQuantite.value !== "" && champQuantite.value !== String(quantite)) {
    champQuantite.value = quantite;
  }
  const supplement = caseExpress.checked ? PRIX_EXPRESS : 0;
  montantDevis.textContent = formaterPrix(prixUnitaire * quantite + supplement);
}

function corrigerQuantiteVide() {
  champQuantite.value = lireQuantite();
  calculerDevis();
}

listePrestations.addEventListener("change", calculerDevis);
champQuantite.addEventListener("input", calculerDevis);
champQuantite.addEventListener("change", corrigerQuantiteVide);
caseExpress.addEventListener("change", calculerDevis);
calculerDevis();

// ===== 4. Compteur de caractères =====
const LIMITE_MESSAGE = 300;
const SEUIL_ALERTE = 20;

const champMessage = document.querySelector("#message");
const compteur = document.querySelector(".form__counter");

function mettreAJourCompteur() {
  const restants = LIMITE_MESSAGE - champMessage.value.length;
  compteur.textContent = `${restants} caractère${restants > 1 ? "s" : ""} restant${restants > 1 ? "s" : ""}`;
  compteur.classList.toggle("form__counter--alerte", restants < SEUIL_ALERTE);
}

champMessage.addEventListener("input", mettreAJourCompteur);
mettreAJourCompteur();
