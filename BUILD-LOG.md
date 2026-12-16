# Journal de construction — L2J Academy

Reconstruction propre de l'app, écrite ligne par ligne depuis le brief d'Ilyes.
Aucun code, aucune image, aucun texte de l'application d'origine n'a été copié.

## Décisions

- **Cible** : site statique, modules natifs, hébergé sur GitHub Pages. Aucun build, donc rien ne peut casser à la compilation.
- **Thème** : nuit uniquement, noir #06060a et or #e4c27c. Le mode clair est refusé par conception, pas oublié.
- **Matière** : verre dépoli via `backdrop-filter`, liseré arc-en-ciel masqué à 1 px, bulle de recherche qui grossit au focus.
- **Contraste** : 15 paires texte/fond mesurées, 0 échec AA. Le reflet ne passe jamais sous du texte.
- **Données** : neuf matières × trois chapitres = 27 fiches, 135 cartes, 135 questions. Identifiants `matiere:chapitre:index`, doublons impossibles.

## Écarts assumés

- L'import de cours accepte du texte collé, pas encore l'OCR d'une photo. Le résumé est extractif et local : annoncé comme tel dans l'écran, pas présenté comme une IA.
- Pas de compte, donc pas de synchronisation entre appareils. Export JSON fourni dans les réglages.
- Les neuf matières suivent le programme de Terminale Bac Pro AGORA ; les dates d'épreuves ne sont pas dans l'app pour ne pas figer une information qui bouge.

## Vérifications

- syntaxe des six modules : OK
- rendu des 34 routes sans exception, aucun écran vide
- 135 cartes / 135 questions, identifiants uniques, aucune question dupliquée
- contraste : 15 paires, 0 échec
