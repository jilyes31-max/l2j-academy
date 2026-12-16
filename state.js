/* L2J Academy — etat local.
   Tout vit dans localStorage : aucune donnee ne part sur un serveur.
   Une seule cle versionnee ; les anciennes formes sont migrees a la lecture. */

const KEY = 'l2j-academy:v1';

const DEFAULTS = {
  version: 1,
  xp: 0,
  streak: { count: 0, last: null },
  chapitresLus: {},
  cartes: {},
  quiz: [],
  erreurs: [],
  notes: [],
  objectif: 40
};

let state = null;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function read() {
  if (state) return state;
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    state = parsed && typeof parsed === 'object' ? Object.assign(clone(DEFAULTS), parsed) : clone(DEFAULTS);
  } catch (e) {
    state = clone(DEFAULTS);
  }
  if (!state.streak || typeof state.streak !== 'object') state.streak = clone(DEFAULTS.streak);
  if (!state.chapitresLus) state.chapitresLus = {};
  if (!state.cartes) state.cartes = {};
  if (!Array.isArray(state.quiz)) state.quiz = [];
  if (!Array.isArray(state.erreurs)) state.erreurs = [];
  if (!Array.isArray(state.notes)) state.notes = [];
  return state;
}

function write() {
  try {
    localStorage.setItem(KEY, JSON.stringify(read()));
  } catch (e) {
    /* stockage plein ou bloque : l'app continue, la progression ne survit pas */
  }
}

function today() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

function touchStreak() {
  const s = read();
  const day = today();
  if (s.streak.last === day) return;
  const yesterday = new Date(Date.now() - 86400000);
  const y = yesterday.getFullYear() + '-' + String(yesterday.getMonth() + 1).padStart(2, '0') + '-' + String(yesterday.getDate()).padStart(2, '0');
  s.streak.count = s.streak.last === y ? s.streak.count + 1 : 1;
  s.streak.last = day;
}

function addXp(n) {
  const s = read();
  s.xp += Math.max(0, Math.round(n));
  touchStreak();
  write();
  return s.xp;
}

function markRead(chapitreUid) {
  const s = read();
  if (s.chapitresLus[chapitreUid]) return false;
  s.chapitresLus[chapitreUid] = today();
  addXp(5);
  write();
  return true;
}

function isRead(chapitreUid) {
  return Boolean(read().chapitresLus[chapitreUid]);
}

function recordCard(uid, known) {
  const s = read();
  const card = s.cartes[uid] || { vu: 0, su: 0, rate: 0, dernier: null };
  card.vu += 1;
  if (known) card.su += 1; else card.rate += 1;
  card.dernier = today();
  s.cartes[uid] = card;
  write();
  return addXp(known ? 2 : 1);
}

function cardState(uid) {
  return read().cartes[uid] || null;
}

function recordQuiz(entree) {
  const s = read();
  s.quiz.push(Object.assign({ date: new Date().toISOString() }, entree));
  if (s.quiz.length > 80) s.quiz = s.quiz.slice(-80);
  s.erreurs = entree.erreurs || s.erreurs;
  write();
  return addXp(10 + Math.round((entree.score || 0) * 0.4));
}

function addErreur(item) {
  const s = read();
  if (!s.erreurs.some(function (e) { return e.uid === item.uid; })) s.erreurs.push(item);
  if (s.erreurs.length > 120) s.erreurs = s.erreurs.slice(-120);
  write();
}

function clearErreur(uid) {
  const s = read();
  s.erreurs = s.erreurs.filter(function (e) { return e.uid !== uid; });
  write();
}

function saveNote(note) {
  const s = read();
  s.notes.push(note);
  if (s.notes.length > 60) s.notes = s.notes.slice(-60);
  write();
}

function notes() {
  return read().notes.slice().reverse();
}

function reset() {
  state = clone(DEFAULTS);
  write();
}

export {
  read, write, addXp, markRead, isRead, recordCard, cardState,
  recordQuiz, addErreur, clearErreur, saveNote, notes, reset, today
};
