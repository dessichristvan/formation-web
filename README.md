# formation-web

Depot de mes travaux de formation web.

## contenu

- `s02-tp2/` : TP2, formulaire d'inscription
- `s03-tp3/` : TP3, fiche produit Atelier Kanvas
- `s04-tp4/` : TP4, en-tete de boutique Atelier Kanvas (Flexbox, sticky)
- `s05-tp5/` : TP5, Page d'accueil « Les Saveurs d'Adjoua »
- `s06-tp6/` : TP6, Le Blog d'Adjoua sur téléphone
- `s07-tp7/` : TP7, Bibliothèque de composants « Les Saveurs d'Adjoua »

## TP6 : poids de la page

Relevé dans l'onglet Réseau de l'inspecteur, avec le cache désactivé.

| | Avant (TP5, JPG) | Après (TP6, WebP, à 360 px) |
|---|---|---|
| Poids total de la page | [756 KB] | [312 KB] |

## TP7 : bibliothèque de composants

Page `composants.html` qui présente chaque élément de l'interface avec ses états.

- Variables dans `:root` : couleurs, rayon, ombres, durées de transition
- Sections : couleurs, boutons, cartes, champ de formulaire, témoignage, animations, thème sombre
- Pseudo-classes : `:hover`, `:focus-visible`, `:active`, `:disabled`, `:not()`, `:user-invalid`, `:user-valid`
- Pseudo-éléments : trait des titres (`::after`), astérisque (`::after`), guillemet (`::before`), flèche (`::after`)
- Animations : `apparition`, `tourner` (chargement), `pulsation` (compteur du panier)
- Thème sombre : uniquement par redéfinition des variables sur `.theme-sombre`
- Accessibilité : focus visible au clavier, bloc `prefers-reduced-motion` en fin de feuilles
