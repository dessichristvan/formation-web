# TP 8 · Intégration : Le Comptoir Numérique

Intégration de la maquette (1 280 px et 375 px) en HTML/CSS : BEM, CSS découpé en fichiers, mobile-first.

## Structure
- `index.html`
- `css/` : `variables.css`, `base.css`, `layout.css`, `composants/` (un fichier par bloc), `utilitaires.css`
- `images/` : photo d'espace de travail, WebP 5 : 4, en 480 et 800 px (`srcset`)
- `plan-bem.jpg` : plan des blocs BEM sur la maquette
- `captures/` : captures à 1 280 px et 375 px

## Crédit photo
Photo d'Olena Bohovyk sur Unsplash, recadrée en 5 : 4 et exportée en WebP (480 et 800 px).

## Choix personnels
- Points de rupture : **48 em (768 px)** pour l'en-tête, l'accueil, les avantages et le pied de page ; **64 em (1 024 px)** pour les trois cartes de tarifs (à 768 px, le prix « 150 000 F CFA » serait trop large dans une carte) ; **75 em (1 200 px)** pour fixer la photo d'accueil à 488 px.
- États : survol des boutons (couleurs de la charte), soulignement des liens du menu, `:focus-visible` (contour mangue lisible, ou brume sur fond foncé), `:active` (léger enfoncement).
- Boutons « Choisir » : `aria-label` pour distinguer les trois formules.

## Différences restantes avec la maquette

| Élément | Différence | Explication |
|---|---|---|
| Photo d'accueil | Vraie photo au lieu du cadre gris à croix | La maquette montre un emplacement vide ; la photo vient d'Unsplash |
| Rendu de la police | Légers écarts de finesse et de largeur des lettres | La maquette est une image exportée d'un PDF ; mon rendu vient de Google Fonts dans le navigateur |
| Titre de l'accueil entre 768 et 1023 px | 44 px au lieu de 56 px | Choix personnel : à 56 px, le titre passerait sur 5 lignes et écraserait la photo |
| Tarifs entre 768 et 1023 px | Cartes empilées au lieu de côte à côte | Choix personnel : trois cartes seraient trop étroites pour le prix « 150 000 F CFA » |
| Carte « Bureau privé » à 375 px | « / mois » reste sur la même ligne que le prix | Dans la maquette, il passe à la ligne ; chez moi la largeur de la carte suffit à tout garder sur une ligne, ce qui reste lisible |
| Menu, boutons, états | Survol, focus et clic ajoutés | La maquette ne les montre pas : ils sont inventés à partir de la charte |
