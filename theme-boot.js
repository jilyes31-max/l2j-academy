/* Pose le theme avant le premier rendu.
   L'app est en nuit uniquement : ce script verrouille data-theme pour eviter
   qu'une preference systeme claire fasse clignoter l'ecran en blanc. */
(function () {
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem('l2j-academy:theme');
    root.setAttribute('data-theme', saved === 'nuit' ? 'nuit' : 'nuit');
  } catch (e) {
    root.setAttribute('data-theme', 'nuit');
  }
  root.style.colorScheme = 'dark';
})();
