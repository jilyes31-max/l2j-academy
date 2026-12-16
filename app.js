/* L2J Academy — routeur et interactivite.
   Routes en hash : l'app fonctionne sur GitHub Pages sans configuration serveur. */

import { MATIERES, getMatiere, toutesLesCartes, toutesLesQuestions } from './data.js';
import * as store from './state.js';
import { esc, pct, bar, toast, chapterUid } from './ui.js';
import {
  renderAccueil, renderMatieres, renderMatiere, renderFiche, renderAtelier,
  renderRecherche, renderProgres, renderCours, renderReglages, introuvable
} from './screens.js';

const main = document.getElementById('contenu');
const dock = document.getElementById('dock');
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

const TABS = { '': 'accueil', matieres: 'matieres', atelier: 'atelier', recherche: 'recherche', progres: 'progres' };

function setTab(name) {
  dock.querySelectorAll('.tab').forEach(function (a) {
    if (a.dataset.tab === name) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
}

function parse() {
  const raw = location.hash.replace(/^#\/?/, '');
  const parts = raw.split('/').filter(function (p) { return p.length; });
  return parts;
}

function render() {
  const parts = parse();
  const route = parts[0] || '';
  let html = '';

  switch (route) {
    case '': html = renderAccueil(); setTab('accueil'); break;
    case 'matieres': html = renderMatieres(); setTab('matieres'); break;
    case 'matiere': html = renderMatiere(parts[1]); setTab('matieres'); break;
    case 'chapitre': html = renderFiche(parts[1], Number(parts[2] || 0)); setTab('matieres'); break;
    case 'cartes': html = renderCartesShell(parts[1], Number(parts[2] || 0)); setTab('matieres'); break;
    case 'quiz': html = renderQuizShell(parts[1], Number(parts[2] || 0)); setTab('matieres'); break;
    case 'session': html = renderQuizShell(null, null, true); setTab('atelier'); break;
    case 'erreurs': html = renderErreursShell(); setTab('atelier'); break;
    case 'atelier': html = renderAtelier(); setTab('atelier'); break;
    case 'recherche': html = renderRecherche(parts[1] ? decodeURIComponent(parts[1]) : ''); setTab('recherche'); break;
    case 'progres': html = renderProgres(); setTab('progres'); break;
    case 'cours': html = renderCours(); setTab('atelier'); break;
    case 'reglages': html = renderReglages(); break;
    default: html = introuvable();
  }

  main.innerHTML = html;
  window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });

  if (route === 'cartes') mountCartes(parts[1], Number(parts[2] || 0));
  if (route === 'quiz') mountQuiz(toutesLesQuestions(parts[1]).filter(function (q) { return q.chapitre === Number(parts[2] || 0); }), getMatiere(parts[1]) ? getMatiere(parts[1]).nom + ' · chapitre ' + (Number(parts[2]) + 1) : 'Quiz');
  if (route === 'session') mountQuiz(tirage(toutesLesQuestions(), 10), 'Session éclair');
  if (route === 'erreurs') mountErreurs();
  if (route === 'cours') mountCours();
  updateXpChip();
}

/* ---------- Cartes ---------- */

function renderCartesShell(mid, idx) {
  const m = getMatiere(mid);
  if (!m || !m.chapitres[idx]) return introuvable();
  const c = m.chapitres[idx];
  return '<div class="screen">' +
    '<div class="hero"><p class="hero__kicker">' + esc(m.nom) + ' · chapitre ' + (idx + 1) + '</p>' +
    '<h1 class="hero__title">' + esc(c.titre) + '</h1>' +
    '<p class="hero__sub">' + c.flashcards.length + ' cartes. Touche la carte pour la retourner, puis dis honnêtement si tu savais.</p></div>' +
    '<div class="deck" id="deck"></div>' +
    '<div class="actions"><a class="btn btn--ghost btn--block" href="#/quiz/' + esc(mid) + '/' + idx + '">Passer au quiz</a></div>' +
  '</div>';
}

function mountCartes(mid, idx) {
  const m = getMatiere(mid);
  if (!m || !m.chapitres[idx]) return;
  const cartes = m.chapitres[idx].flashcards.map(function (f, fi) {
    return { uid: mid + ':' + idx + ':' + fi, recto: f.recto, verso: f.verso };
  });
  const zone = document.getElementById('deck');
  let i = 0;
  let sues = 0;

  function dessine() {
    if (i >= cartes.length) {
      zone.innerHTML = '<div class="card"><div class="card__body"><h2 class="card__title">Paquet terminé</h2>' +
        '<p class="card__text">' + sues + ' carte' + (sues > 1 ? 's' : '') + ' sue' + (sues > 1 ? 's' : '') + ' sur ' + cartes.length + '. Les cartes non sues reviendront au prochain passage.</p></div>' +
        '<div class="actions" style="margin-top:var(--s-4)">' +
        '<a class="btn btn--primary" href="#/quiz/' + esc(mid) + '/' + idx + '">Tester avec le quiz</a>' +
        '<button class="btn" type="button" id="rejouer">Refaire le paquet</button>' +
        '</div></div>';
      const rejouer = document.getElementById('rejouer');
      if (rejouer) rejouer.addEventListener('click', function () { i = 0; sues = 0; dessine(); });
      return;
    }
    const c = cartes[i];
    zone.innerHTML =
      '<div class="quiz__head"><span class="quiz__count">Carte ' + (i + 1) + ' / ' + cartes.length + '</span><span>' + sues + ' sue' + (sues > 1 ? 's' : '') + '</span></div>' +
      bar(pct(i, cartes.length), 'bar--thin') +
      '<button class="flashcard" type="button" id="carte" aria-pressed="false" aria-label="Retourner la carte">' +
        '<span class="flashcard__inner">' +
          '<span class="face face--front"><span class="face__label">Question</span><span class="face__text">' + esc(c.recto) + '</span><span class="face__hint">Touche pour voir la réponse</span></span>' +
          '<span class="face face--back"><span class="face__label">Réponse</span><span class="face__text">' + esc(c.verso) + '</span><span class="face__hint">Alors, tu savais ?</span></span>' +
        '</span>' +
      '</button>' +
      '<div class="actions" id="jugement" hidden>' +
        '<button class="btn" style="flex:1 1 0" type="button" data-jugement="non">À revoir</button>' +
        '<button class="btn btn--primary" style="flex:1 1 0" type="button" data-jugement="oui">Je savais</button>' +
      '</div>';

    const carte = document.getElementById('carte');
    const jugement = document.getElementById('jugement');
    carte.addEventListener('click', function () {
      const flipped = carte.getAttribute('aria-pressed') === 'true';
      carte.setAttribute('aria-pressed', flipped ? 'false' : 'true');
      jugement.hidden = flipped;
    });
    jugement.querySelectorAll('[data-jugement]').forEach(function (b) {
      b.addEventListener('click', function () {
        const oui = b.dataset.jugement === 'oui';
        if (oui) sues += 1;
        store.recordCard(c.uid, oui);
        updateXpChip();
        i += 1;
        dessine();
      });
    });
  }

  dessine();
}

/* ---------- Quiz ---------- */

function tirage(liste, n) {
  const copie = liste.slice();
  for (let i = copie.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copie[i]; copie[i] = copie[j]; copie[j] = tmp;
  }
  return copie.slice(0, n);
}

function renderQuizShell(mid, idx) {
  return '<div class="screen"><div id="quiz-zone"></div></div>';
}

function mountQuiz(questions, titre) {
  const zone = document.getElementById('quiz-zone');
  if (!zone) return;
  if (!questions.length) {
    zone.innerHTML = '<div class="hero"><h1 class="hero__title">Rien à réviser ici</h1></div>';
    return;
  }
  let i = 0;
  let bonnes = 0;
  const ratees = [];

  function dessine() {
    if (i >= questions.length) {
      const score = Math.round((bonnes / questions.length) * 100);
      store.recordQuiz({ titre: titre, score: bonnes, total: questions.length, erreurs: store.read().erreurs });
      updateXpChip();
      zone.innerHTML = '<div class="screen">' +
        '<div class="hero"><p class="hero__kicker">Résultat</p><h1 class="hero__title">' + bonnes + ' / ' + questions.length + '</h1>' +
        '<p class="hero__sub">' + (score >= 80 ? 'Solide. Garde ce rythme, c\'est exactement le niveau attendu au bac.' : score >= 50 ? 'La base est là. Ce qui est raté revient dans « Mes erreurs ».' : 'Trop tôt pour paniquer : reprends la fiche, puis refais ce quiz demain.') + '</p></div>' +
        bar(score) +
        (ratees.length ? '<section class="section"><h2 class="section__title">À revoir</h2><ul class="list">' + ratees.map(function (q) {
          return '<li class="card card--tight"><p class="card__text" style="color:var(--text)">' + esc(q.question) + '</p><p class="note" style="margin-top:var(--s-2)">' + esc(q.explication) + '</p></li>';
        }).join('') + '</ul></section>' : '') +
        '<div class="actions"><a class="btn btn--primary btn--block" href="#/erreurs">Rejouer mes erreurs</a><a class="btn btn--ghost btn--block" href="#/">Retour à l\'accueil</a></div>' +
      '</div>';
      return;
    }

    const q = questions[i];
    zone.innerHTML = '<div class="screen">' +
      '<div class="quiz__head"><span class="quiz__count">Question ' + (i + 1) + ' / ' + questions.length + '</span><span>' + esc(titre) + '</span></div>' +
      bar(pct(i, questions.length), 'bar--thin') +
      '<div class="card"><p class="quiz__question">' + esc(q.question) + '</p>' +
      '<ul class="options" style="margin-top:var(--s-4)">' + q.options.map(function (o, oi) {
        return '<li><button class="option" type="button" data-option="' + oi + '"><span class="option__key">' + String.fromCharCode(65 + oi) + '</span><span>' + esc(o) + '</span></button></li>';
      }).join('') + '</ul>' +
      '<div id="retour" style="margin-top:var(--s-3)"></div></div>' +
    '</div>';

    const boutons = zone.querySelectorAll('[data-option]');
    boutons.forEach(function (b) {
      b.addEventListener('click', function () {
        const choix = Number(b.dataset.option);
        const juste = choix === q.bonne;
        if (juste) bonnes += 1; else ratees.push(q);
        if (!juste) store.addErreur({ uid: q.uid, question: q.question, explication: q.explication, matiere: q.matiere, href: '#/quiz/' + q.matiereId + '/' + q.chapitre });
        boutons.forEach(function (x) {
          x.disabled = true;
          const n = Number(x.dataset.option);
          if (n === q.bonne) x.classList.add('is-correct');
          else if (n === choix) x.classList.add('is-wrong');
        });
        const retour = document.getElementById('retour');
        retour.innerHTML = '<p class="explain">' + (juste ? 'Juste. ' : 'Raté. ') + esc(q.explication) + '</p>' +
          '<button class="btn btn--primary btn--block" type="button" id="suivant" style="margin-top:var(--s-3)">' + (i + 1 === questions.length ? 'Voir mon score' : 'Question suivante') + '</button>';
        const suivant = document.getElementById('suivant');
        suivant.focus();
        suivant.addEventListener('click', function () { i += 1; dessine(); });
      });
    });
  }

  dessine();
}

/* ---------- Mes erreurs ---------- */

function renderErreursShell() {
  const erreurs = store.read().erreurs;
  return '<div class="screen">' +
    '<div class="hero"><p class="hero__kicker">Atelier</p><h1 class="hero__title">Mes erreurs</h1>' +
    '<p class="hero__sub">' + (erreurs.length ? 'Les questions ratées, une par une, jusqu\'à ce qu\'elles passent.' : 'Aucune erreur enregistrée. Fais un quiz, ce qui est raté atterrit ici.') + '</p></div>' +
    '<div id="quiz-zone"></div>' +
  '</div>';
}

function mountErreurs() {
  const liste = store.read().erreurs;
  const toutes = toutesLesQuestions();
  const questions = liste.map(function (e) {
    return toutes.find(function (q) { return q.uid === e.uid; });
  }).filter(Boolean);
  if (!questions.length) {
    document.getElementById('quiz-zone').innerHTML = '<div class="actions"><a class="btn btn--primary btn--block" href="#/atelier">Retour à l\'atelier</a></div>';
    return;
  }
  mountQuiz(questions, 'Mes erreurs');
}

/* ---------- Mes cours ---------- */

function resumeLocal(texte) {
  const propre = texte.replace(/\s+/g, ' ').trim();
  const phrases = propre.match(/[^.!?]+[.!?]?/g) || [];
  if (phrases.length <= 2) return propre.slice(0, 400);
  const mots = propre.toLowerCase().match(/[a-zà-ÿ]{5,}/g) || [];
  const freq = {};
  mots.forEach(function (m) { freq[m] = (freq[m] || 0) + 1; });
  const notees = phrases.map(function (p, i) {
    const dedans = p.toLowerCase().match(/[a-zà-ÿ]{5,}/g) || [];
    const score = dedans.reduce(function (n, m) { return n + (freq[m] || 0); }, 0) / (dedans.length || 1);
    return { p: p.trim(), i: i, score: score };
  }).filter(function (x) { return x.p.length > 30; });
  return notees.sort(function (a, b) { return b.score - a.score; }).slice(0, 3)
    .sort(function (a, b) { return a.i - b.i; })
    .map(function (x) { return x.p; }).join(' ');
}

function mountCours() {
  const form = document.getElementById('form-cours');
  if (!form) return;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const titre = form.titre.value.trim();
    const mid = form.matiere.value;
    const texte = form.texte.value.trim();
    if (!titre || texte.length < 40) { toast('Ajoute un titre et un peu de texte'); return; }
    const m = getMatiere(mid);
    store.saveNote({
      titre: titre,
      matiereId: mid,
      matiereNom: m ? m.nom : mid,
      texte: texte,
      resume: resumeLocal(texte),
      date: new Date().toISOString().slice(0, 10)
    });
    toast('Cours enregistré sur cet appareil');
    render();
  });
}

/* ---------- Global ---------- */

function updateXpChip() {
  const chip = document.getElementById('xp-value');
  if (chip) chip.textContent = store.read().xp;
}

document.addEventListener('click', function (e) {
  const btn = e.target.closest('[data-action]');
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === 'fiche-lue') {
    const ok = store.markRead(chapterUid(btn.dataset.mid, btn.dataset.idx));
    if (ok) toast('Fiche validée · +5 XP');
    updateXpChip();
    btn.disabled = true;
    btn.textContent = 'Fiche déjà validée';
  }

  if (action === 'objectif') {
    const s = store.read();
    s.objectif = Number(btn.dataset.valeur) || 40;
    store.write();
    render();
    toast('Objectif : ' + s.objectif + ' XP par jour');
  }

  if (action === 'export') {
    const data = JSON.stringify(store.read(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'l2j-academy-progression.json';
    a.click();
    URL.revokeObjectURL(a.href);
    toast('Fichier de sauvegarde téléchargé');
  }

  if (action === 'reset') {
    if (window.confirm('Effacer toute la progression ? Cette action ne peut pas être annulée.')) {
      store.reset();
      render();
      toast('Progression effacée');
    }
  }

  if (action === 'reglages') {
    location.hash = '#/reglages';
  }
});

document.getElementById('btn-settings').addEventListener('click', function () {
  location.hash = '#/reglages';
});

searchForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const q = searchInput.value.trim();
  location.hash = q ? '#/recherche/' + encodeURIComponent(q) : '#/recherche';
});

searchInput.addEventListener('input', function () {
  searchForm.classList.toggle('is-focused', searchInput.value.length > 0 || document.activeElement === searchInput);
});

document.addEventListener('keydown', function (e) {
  if (e.key === '/' && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  }
});

window.addEventListener('hashchange', render);
render();
