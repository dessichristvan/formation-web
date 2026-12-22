# TP 11 : Ayé Couture devient interactive

Copie du TP 9 (`s09-tp9`) à laquelle on ajoute du JavaScript dans `js/main.js` (relié avec `defer`).
Charte, couleurs et polices : voir le README du TP 9. Les couleurs du thème sombre sont les variables `--c-*` de `css/base.css`.

## Fonctions ajoutées
s
| Fonction | Rôle | Comment la tester |
|---|---|---|
| `basculerMenu` | Ouvre et ferme le menu sous 768 px, met à jour `aria-expanded` et le texte « Menu » / « Fermer » | Réduire la fenêtre sous 768 px, cliquer sur « Menu », ou Tab puis Entrée. Au-dessus de 768 px le bouton disparaît |
| `basculerTheme` | Ajoute ou retire `theme-sombre` sur `body` ; le bouton annonce le thème à venir. Bonus : le choix est mémorisé avec `localStorage` | Cliquer sur « Thème sombre », puis recharger la page |
| `calculerDevis`, `formaterPrix` | Total = prix × quantité (1 à 10) + 5 000 F CFA si express (une seule fois) | Robe × 2 + express = 41 000 F CFA. Taper 50 donne 10, un champ vide compte 1 |
| `mettreAJourCompteur` | Caractères restants sur 300, en rouge sous 20 | Taper dans le message, ou coller 285 caractères |
| `envoyerFormulaire` (bonus) | Message de remerciement sans recharger la page | Remplir le formulaire et l'envoyer |

## Choix
- Le JavaScript ne fait qu'ajouter ou retirer des classes BEM (`header__nav--ouvert`, `form__counter--alerte`, `theme-sombre`) : l'apparence reste dans le CSS.
- Les boutons sont de vrais `button`. Le total du devis est dans un `role="status"`.