/* L2J Academy — rendu des ecrans.
   Chaque ecran est une fonction pure qui renvoie du HTML ; l'interactivite
   est branchee dans app.js. Aucun texte ne repose sur un reflet. */

import { MATIERES, getMatiere, recherche, toutesLesCartes, toutesLesQuestions } from './data.js';
import { esc, pct, bar, empty, chevron, greeting, dateLongue, chapterUid } from './ui.js';
import { read, isRead, notes } from './state.js';

function etatMatiere(m) {
  const total = m.chapitres.length;
  const lus = m.chapitres.filter(function (c, i) { return isRead(chapterUid(m.id, i)); }).length;
  const cartes = m.chapitres.reduce(function (n, c) { return n + c.flashcards.length; }, 0);
  const s = read();
  const sues = m.chapitres.reduce(function (n, c, i) {
    return n + c.flashcards.filter(function (_, ci) { return s.cartes[m.id + ':' + i + ':' + ci]; }).length;
  }, 0);
  return { lus: lus, total: total, cartes: cartes, sues: sues, progression: pct(lus + (sues / (cartes || 1)) * 4, total + 4) };
}

function carteMatiere(m) {
  const e = etatMatiere(m);
  return '' +
    '<a class="matiere' + (m.priorite ? ' matiere--priorite' : '') + '" href="#/matiere/' + esc(m.id) + '">' +
      '<div class="matiere__top">' +
        '<span class="matiere__glyph" aria-hidden="true">' + esc(m.sigle) + '</span>' +
        (m.priorite ? '<span class="badge">Priorité</span>' : '<span class="badge badge--soft">' + e.lus + '/' + e.total + '</span>') +
      '</div>' +
      '<span class="matiere__name">' + esc(m.nom) + '</span>' +
      '<span class="matiere__desc">' + esc(m.desc) + '</span>' +
      '<div class="matiere__foot">' + bar(e.progression, 'bar--thin') + '</div>' +
    '</a>';
}

export function renderAccueil() {
  const s = read();
  const objectif = s.objectif || 40;
  const fait = Math.min(objectif, s.xp % objectif === 0 && s.xp > 0 ? objectif : s.xp % objectif);
  const jour = new Date().getDate();
  const priorite = MATIERES.find(function (m) { return m.priorite; }) || MATIERES[0];
  const chapitre = priorite.chapitres[0];

  return '<div class="screen">' +
    '<div class="hero">' +
      '<p class="hero__kicker">' + esc(dateLongue()) + ' · Jour ' + jour + '</p>' +
      '<h1 class="hero__title">' + esc(greeting()) + ', Ilyes.<br><em>On avance un peu ?</em></h1>' +
      '<p class="hero__sub">Terminale Bac Pro AGORA, neuf matières, une seule règle : une session courte et tu sais quelque chose de plus.</p>' +
    '</div>' +

    '<div class="kpis">' +
      '<div class="kpi"><div class="kpi__value">' + s.xp + '</div><div class="kpi__label">XP au total</div></div>' +
      '<div class="kpi"><div class="kpi__value">' + (s.streak.count || 0) + '</div><div class="kpi__label">jours de suite</div></div>' +
      '<div class="kpi"><div class="kpi__value">' + fait + '/' + objectif + '</div><div class="kpi__label">objectif du jour</div></div>' +
    '</div>' +

    '<section class="section">' +
      '<div class="section__head"><h2 class="section__title">Priorité du jour</h2><a class="section__link" href="#/matieres">Toutes les matières</a></div>' +
      '<div class="card">' +
        '<div class="card__row">' +
          '<span class="matiere__glyph" aria-hidden="true">' + esc(priorite.sigle) + '</span>' +
          '<div class="card__body">' +
            '<h3 class="card__title">' + esc(priorite.nom) + ' · ' + esc(chapitre.titre) + '</h3>' +
            '<p class="card__text">Ta matière la plus fragile. Une fiche, cinq cartes, cinq questions : dix minutes suffisent.</p>' +
          '</div>' +
        '</div>' +
        '<div class="actions" style="margin-top:var(--s-4)">' +
          '<a class="btn btn--primary" href="#/chapitre/' + esc(priorite.id) + '/0">Commencer</a>' +
          '<a class="btn" href="#/cartes/' + esc(priorite.id) + '/0">Cartes</a>' +
        '</div>' +
      '</div>' +
    '</section>' +

    '<section class="section">' +
      '<div class="section__head"><h2 class="section__title">Tes matières</h2><a class="section__link" href="#/matieres">Tout voir</a></div>' +
      '<div class="matieres">' + MATIERES.map(carteMatiere).join('') + '</div>' +
    '</section>' +

    '<section class="section">' +
      '<div class="section__head"><h2 class="section__title">Atelier</h2><a class="section__link" href="#/atelier">Ouvrir</a></div>' +
      '<ul class="list">' +
        '<li><a class="row-link" href="#/atelier"><span class="row-link__main"><span class="row-link__title">Session éclair</span><span class="row-link__sub">10 questions mélangées, tous les jours</span></span>' + chevron() + '</a></li>' +
        '<li><a class="row-link" href="#/erreurs"><span class="row-link__main"><span class="row-link__title">Mes erreurs</span><span class="row-link__sub">' + (s.erreurs.length ? s.erreurs.length + ' question' + (s.erreurs.length > 1 ? 's' : '') + ' à revoir' : 'Rien à revoir, pour l\'instant') + '</span></span>' + chevron() + '</a></li>' +
        '<li><a class="row-link" href="#/cours"><span class="row-link__main"><span class="row-link__title">Mes cours</span><span class="row-link__sub">Ajouter une page de cours, une photo ou un PDF</span></span>' + chevron() + '</a></li>' +
      '</ul>' +
    '</section>' +
  '</div>';
}

export function renderMatieres() {
  return '<div class="screen">' +
    '<div class="hero"><p class="hero__kicker">Neuf matières</p><h1 class="hero__title">Tes matières</h1>' +
    '<p class="hero__sub">Chaque matière contient trois chapitres : une fiche, des cartes et un quiz corrigé.</p></div>' +
    '<div class="matieres" id="grille-matieres">' + MATIERES.map(carteMatiere).join('') + '</div>' +
  '</div>';
}

export function renderMatiere(id) {
  const m = getMatiere(id);
  if (!m) return introuvable();
  const e = etatMatiere(m);
  return '<div class="screen">' +
    '<div class="hero">' +
      '<p class="hero__kicker">Matière · ' + esc(m.sousTitre) + '</p>' +
      '<h1 class="hero__title">' + esc(m.nom) + '</h1>' +
      '<p class="hero__sub">' + esc(m.desc) + '</p>' +
    '</div>' +
    '<div class="card card--tight">' +
      '<div class="card__row"><div class="card__body"><p class="card__text">Progression</p></div>' +
      '<span class="badge">' + e.progression + ' %</span></div>' +
      '<div style="margin-top:var(--s-3)">' + bar(e.progression) + '</div>' +
      '<p class="note" style="margin-top:var(--s-3)">' + e.lus + ' fiche' + (e.lus > 1 ? 's' : '') + ' lue' + (e.lus > 1 ? 's' : '') + ' sur ' + e.total + ' · ' + e.sues + ' carte' + (e.sues > 1 ? 's' : '') + ' revue' + (e.sues > 1 ? 's' : '') + ' sur ' + e.cartes + '</p>' +
    '</div>' +
    '<section class="section"><h2 class="section__title">Chapitres</h2>' +
      '<ul class="list">' + m.chapitres.map(function (c, i) {
        const fait = isRead(chapterUid(m.id, i));
        return '<li class="card card--tight">' +
          '<div class="card__row">' +
            '<div class="card__body">' +
              '<h3 class="card__title">' + (i + 1) + '. ' + esc(c.titre) + '</h3>' +
              '<p class="card__text">' + esc(c.resume.slice(0, 96)) + '…</p>' +
            '</div>' +
            (fait ? '<span class="badge badge--ok">Lu</span>' : '') +
          '</div>' +
          '<div class="actions" style="margin-top:var(--s-3)">' +
            '<a class="btn btn--sm btn--primary" href="#/chapitre/' + esc(m.id) + '/' + i + '">La fiche</a>' +
            '<a class="btn btn--sm" href="#/cartes/' + esc(m.id) + '/' + i + '">' + c.flashcards.length + ' cartes</a>' +
            '<a class="btn btn--sm" href="#/quiz/' + esc(m.id) + '/' + i + '">' + c.quiz.length + ' questions</a>' +
          '</div>' +
        '</li>';
      }).join('') + '</ul>' +
    '</section>' +
  '</div>';
}

export function renderFiche(mid, idx) {
  const m = getMatiere(mid);
  if (!m || !m.chapitres[idx]) return introuvable();
  const c = m.chapitres[idx];
  const fait = isRead(chapterUid(mid, idx));
  return '<div class="screen">' +
    '<div class="hero">' +
      '<p class="hero__kicker">' + esc(m.nom) + ' · Chapitre ' + (Number(idx) + 1) + '</p>' +
      '<h1 class="hero__title">' + esc(c.titre) + '</h1>' +
    '</div>' +
    '<article class="card"><p class="card__text" style="font-size:0.95rem;color:var(--text)">' + esc(c.resume) + '</p></article>' +
    '<section class="section"><h2 class="section__title">Notions clés</h2>' +
      '<ul class="list">' + c.notions.map(function (n) {
        return '<li class="row-link"><span class="row-link__main"><span class="row-link__title">' + esc(n.terme) + '</span><span class="row-link__sub">' + esc(n.definition) + '</span></span></li>';
      }).join('') + '</ul>' +
    '</section>' +
    '<div class="actions">' +
      '<button class="btn btn--primary btn--block" type="button" data-action="fiche-lue" data-mid="' + esc(mid) + '" data-idx="' + esc(idx) + '"' + (fait ? ' disabled' : '') + '>' + (fait ? 'Fiche déjà validée' : 'J\'ai compris · +5 XP') + '</button>' +
    '</div>' +
    '<div class="actions">' +
      '<a class="btn btn--block" href="#/cartes/' + esc(mid) + '/' + idx + '">Passer aux ' + c.flashcards.length + ' cartes</a>' +
      '<a class="btn btn--ghost btn--block" href="#/quiz/' + esc(mid) + '/' + idx + '">Tester avec le quiz</a>' +
    '</div>' +
  '</div>';
}

export function renderAtelier() {
  const s = read();
  return '<div class="screen">' +
    '<div class="hero"><p class="hero__kicker">Atelier</p><h1 class="hero__title">S\'entraîner sans réfléchir à quoi réviser</h1>' +
    '<p class="hero__sub">Trois portes, aucune ne choisit une matière à ta place.</p></div>' +
    '<ul class="list">' +
      '<li class="card card--tight"><div class="card__body"><h3 class="card__title">Session éclair</h3><p class="card__text">10 questions tirées dans les neuf matières, corrigées une par une.</p></div><div class="actions" style="margin-top:var(--s-3)"><a class="btn btn--primary btn--sm" href="#/session">Lancer</a></div></li>' +
      '<li class="card card--tight"><div class="card__body"><h3 class="card__title">Cartes ciblées</h3><p class="card__text">Choisis la matière, puis le chapitre : le paquet ne mélange rien d\'autre.</p></div>' +
        '<ul class="chips">' + MATIERES.slice(0, 9).map(function (m) {
          const n = (m.chapitres || []).reduce(function (t, c) { return t + ((c.flashcards || []).length); }, 0);
          return '<li><a class="chip" href="#/cartes/' + esc(m.id) + '/0"><span class="chip__name">' + esc(m.nom) + '</span><span class="chip__meta">' + n + ' cartes</span></a></li>';
        }).join('') + '</ul></li>' +
      '<li class="card card--tight"><div class="card__body"><h3 class="card__title">Mes erreurs</h3><p class="card__text">' + (s.erreurs.length ? s.erreurs.length + ' question' + (s.erreurs.length > 1 ? 's' : '') + ' en attente.' : 'Aucune erreur enregistrée pour l\'instant.') + '</p></div>' +
        '<div class="actions" style="margin-top:var(--s-3)"><a class="btn btn--sm" href="#/erreurs">Rejouer mes erreurs</a></div></li>' +
    '</ul>' +
  '</div>';
}

export function renderRecherche(q) {
  const terme = (q || '').trim();
  if (!terme) {
    return '<div class="screen">' +
      '<div class="hero"><p class="hero__kicker">Recherche</p><h1 class="hero__title">Cherche une notion</h1>' +
      '<p class="hero__sub">Tape un mot dans la capsule en haut : le titre d\'un chapitre, une notion, une question.</p></div>' +
      empty('Rien n\'est encore tapé', 'Par exemple : TVA, contrat de travail, present perfect, probabilité.') +
    '</div>';
  }
  const trouves = recherche(terme);
  return '<div class="screen">' +
    '<div class="hero"><p class="hero__kicker">Recherche</p><h1 class="hero__title">' + trouves.length + ' résultat' + (trouves.length > 1 ? 's' : '') + ' pour « ' + esc(terme) + ' »</h1></div>' +
    (trouves.length ? '<ul class="list">' + trouves.map(function (r) {
      return '<li><a class="row-link" href="' + esc(r.href) + '"><span class="row-link__main"><span class="row-link__title">' + esc(r.titre) + '</span><span class="row-link__sub">' + esc(r.type) + ' · ' + esc(r.matiere) + ' — ' + esc(r.snippet) + '</span></span>' + chevron() + '</a></li>';
    }).join('') + '</ul>' : empty('Aucun résultat', 'Essaie un mot plus court, ou ouvre directement la matière dans l\'onglet Matières.')) +
  '</div>';
}

export function renderProgres() {
  const s = read();
  const derniers = s.quiz.slice(-5).reverse();
  return '<div class="screen">' +
    '<div class="hero"><p class="hero__kicker">Progrès</p><h1 class="hero__title">Ce que tu as réellement fait</h1></div>' +
    '<div class="kpis">' +
      '<div class="kpi"><div class="kpi__value">' + s.xp + '</div><div class="kpi__label">XP</div></div>' +
      '<div class="kpi"><div class="kpi__value">' + (s.streak.count || 0) + '</div><div class="kpi__label">jours de suite</div></div>' +
      '<div class="kpi"><div class="kpi__value">' + s.quiz.length + '</div><div class="kpi__label">quiz terminés</div></div>' +
    '</div>' +
    '<section class="section"><h2 class="section__title">Par matière</h2><ul class="list">' +
      MATIERES.map(function (m) {
        const e = etatMatiere(m);
        return '<li class="row-link"><span class="row-link__main"><span class="row-link__title">' + esc(m.nom) + '</span><span class="row-link__sub">' + e.lus + '/' + e.total + ' fiches · ' + e.sues + '/' + e.cartes + ' cartes</span><div style="margin-top:var(--s-2)">' + bar(e.progression, 'bar--thin') + '</div></span><span class="badge badge--soft">' + e.progression + '%</span></li>';
      }).join('') + '</ul></section>' +
    '<section class="section"><h2 class="section__title">Derniers quiz</h2>' +
      (derniers.length ? '<ul class="list">' + derniers.map(function (q) {
        return '<li class="row-link"><span class="row-link__main"><span class="row-link__title">' + esc(q.titre) + '</span><span class="row-link__sub">' + esc(q.date.slice(0, 10)) + ' · ' + q.score + '/' + q.total + '</span></span></li>';
      }).join('') + '</ul>' : empty('Pas encore de quiz', 'Un quiz terminé apparaît ici avec son score.')) +
    '</section>' +
    '<div class="actions"><a class="btn btn--block" href="#/reglages">Réglages et sauvegarde</a></div>' +
  '</div>';
}

export function renderCours() {
  const mesNotes = notes();
  return '<div class="screen">' +
    '<div class="hero"><p class="hero__kicker">Mes cours</p><h1 class="hero__title">Ajoute une page de cours</h1>' +
    '<p class="hero__sub">Colle le texte de ton cours : il est gardé sur ton téléphone, jamais envoyé ailleurs.</p></div>' +
    '<form class="card" id="form-cours">' +
      '<div class="card__body">' +
        '<label class="hero__kicker" for="cours-titre">Titre</label>' +
        '<input class="option" id="cours-titre" name="titre" required placeholder="Ex. La facture et la TVA" style="width:100%;margin:var(--s-2) 0 var(--s-4)">' +
        '<label class="hero__kicker" for="cours-matiere">Matière</label>' +
        '<select class="option" id="cours-matiere" name="matiere" style="width:100%;margin:var(--s-2) 0 var(--s-4)">' +
          MATIERES.map(function (m) { return '<option value="' + esc(m.id) + '">' + esc(m.nom) + '</option>'; }).join('') +
        '</select>' +
        '<label class="hero__kicker" for="cours-texte">Texte du cours</label>' +
        '<textarea class="option" id="cours-texte" name="texte" rows="6" required placeholder="Colle ici ton cours…" style="width:100%;margin:var(--s-2) 0"></textarea>' +
      '</div>' +
      '<div class="actions" style="margin-top:var(--s-3)"><button class="btn btn--primary" type="submit">Enregistrer le cours</button></div>' +
      '<p class="note" style="margin-top:var(--s-3)">Le résumé automatique se fait sur ton appareil, sans intelligence artificielle : il reprend les phrases les plus denses du texte. Relis-le, il ne remplace pas ta fiche.</p>' +
    '</form>' +
    '<section class="section"><h2 class="section__title">Cours enregistrés</h2>' +
      (mesNotes.length ? '<ul class="list">' + mesNotes.map(function (n) {
        return '<li class="card card--tight"><h3 class="card__title">' + esc(n.titre) + '</h3><p class="card__text">' + esc(n.matiereNom) + ' · ' + esc(n.date) + '</p><p class="card__text" style="margin-top:var(--s-2)">' + esc(n.resume) + '</p></li>';
      }).join('') + '</ul>' : empty('Aucun cours enregistré', 'Ton premier cours collé apparaîtra ici, avec son résumé.')) +
    '</section>' +
  '</div>';
}

export function renderReglages() {
  const s = read();
  return '<div class="screen">' +
    '<div class="hero"><p class="hero__kicker">Réglages</p><h1 class="hero__title">Sauvegarde et confort</h1></div>' +
    '<div class="card"><div class="card__body"><h3 class="card__title">Objectif quotidien</h3><p class="card__text">Points à atteindre chaque jour.</p></div>' +
      '<div class="actions" style="margin-top:var(--s-3)">' +
        [20, 40, 60].map(function (n) { return '<button class="btn btn--sm' + (s.objectif === n ? ' btn--primary' : '') + '" type="button" data-action="objectif" data-valeur="' + n + '">' + n + ' XP</button>'; }).join('') +
      '</div></div>' +
    '<div class="card"><div class="card__body"><h3 class="card__title">Sauvegarder</h3><p class="card__text">Exporte ta progression dans un fichier, ou remets tout à zéro.</p></div>' +
      '<div class="actions" style="margin-top:var(--s-3)"><button class="btn btn--sm" type="button" data-action="export">Exporter mes données</button><button class="btn btn--sm" type="button" data-action="reset">Tout effacer</button></div></div>' +
    '<div class="card"><div class="card__body"><h3 class="card__title">Mode nuit verrouillé</h3><p class="card__text">L\'app reste en noir et or, même si ton téléphone est en clair. C\'est voulu : le noir et l\'or font partie de l\'identité.</p></div></div>' +
    '<p class="note">L2J Academy · version 2.0 · données locales, aucun compte, aucun envoi.</p>' +
  '</div>';
}

export function introuvable() {
  return '<div class="screen">' + empty('Écran introuvable', 'Ce lien ne correspond à rien. Reviens à l\'accueil.', '<a class="btn btn--primary" href="#/">Retour à l\'accueil</a>') + '</div>';
}

export { etatMatiere };
