# L2J Academy

Le prof particulier d'un seul élève : Ilyes, Terminale Bac Pro AGORA.
Neuf matières, trois chapitres chacune, une fiche, cinq cartes et cinq questions par chapitre.

Application web statique, sans serveur, sans compte, sans dépendance :
HTML, CSS et modules JavaScript natifs. Les données restent dans le navigateur.

## Lancer

Ouvrir `index.html` ne suffit pas (les modules exigent http).
Servir le dossier :

```bash
npx serve .
# ou
python3 -m http.server 8080
```

## Structure

| Fichier | Rôle |
| --- | --- |
| `index.html` | coque : barre haute, capsule de recherche, dock, point de montage |
| `tokens.css` | couleurs, échelle, rayons, mouvement — source unique |
| `app.css` | interface, verre dépoli, reflet, cartes, quiz |
| `theme-boot.js` | verrouille le thème nuit avant le premier rendu |
| `state.js` | progression locale (XP, série, cartes, quiz, erreurs, cours) |
| `ui.js` | échappement, toast, formats, identifiants |
| `data.js` | contenu des neuf matières + recherche |
| `screens.js` | rendu des écrans |
| `app.js` | routeur et interactivité |

## Corrections livrées

| Symptôme | Cause | Correction |
| --- | --- | --- |
| Reflets illisibles | dégradés et halos passaient sous le texte | le reflet arc-en-ciel est masqué au liseré de 1 px ; tout texte repose sur une surface opaque à 92 % ; toutes les paires sont ≥ 4.5:1 |
| Matières vide après scroll | le rendu dépendait d'une révélation au défilement | la grille est rendue entièrement, sans observateur ni animation d'apparition |
| Flashcard en miroir | faces sans `backface-visibility` | `preserve-3d` + `backface-visibility: hidden` sur les deux faces, verso pré-tourné |
| Atelier ouvrait Espagnol | route par défaut de la première matière | l'Atelier a sa propre route ; chaque carte porte sa matière explicite |
| Splash bloquant | écran d'attente avant l'app | plus de splash : l'app est utilisable à la première frame |
| Doublons | contenu régénéré sans contrôle | identifiants dérivés de la position, dédoublonnage à la génération, test dans le build |
| Mode clair | préférence système suivie | `color-scheme: dark` verrouillé, thème posé avant le rendu |

## Accessibilité

- cibles tactiles ≥ 44 px, focus visible 2 px or
- `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast` gérés
- HTML sémantique, libellés sur les champs, `aria-current` sur l'onglet actif

## Licence

Code original, contenu rédigé pour ce projet. Aucun actif repris d'une autre application.
