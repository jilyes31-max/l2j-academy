/* Petits utilitaires d'interface : echappement, toast, formats, icones. */

const ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

export function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, function (c) { return ESCAPES[c]; });
}

export function pct(part, total) {
  if (!total) return 0;
  return Math.max(0, Math.min(100, Math.round((part / total) * 100)));
}

export function plural(n, one, many) {
  return n === 1 ? one : many;
}

let toastTimer = null;
export function toast(message) {
  const node = document.getElementById('toast');
  if (!node) return;
  node.textContent = message;
  node.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { node.classList.remove('is-on'); }, 2600);
}

export function bar(value, extraClass) {
  return '<div class="bar ' + (extraClass || '') + '" role="progressbar" aria-valuenow="' + value +
    '" aria-valuemin="0" aria-valuemax="100"><span class="bar__fill" style="width:' + value + '%"></span></div>';
}

export function empty(title, text, action) {
  return '<div class="empty"><p class="empty__title">' + esc(title) + '</p><p class="empty__text">' + esc(text) + '</p>' + (action || '') + '</div>';
}

export function chevron() {
  return '<svg class="row-link__chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
}

export function greeting(date) {
  const h = (date || new Date()).getHours();
  if (h < 6) return 'Il est tard';
  if (h < 12) return 'Bonjour';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

export function dateLongue(date) {
  try {
    return new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(date || new Date());
  } catch (e) {
    return '';
  }
}

export function chapterUid(matiereId, index) {
  return matiereId + ':' + index;
}

export function cardUid(matiereId, index, cardIndex) {
  return matiereId + ':' + index + ':' + cardIndex;
}

export function questionUid(matiereId, index, qIndex) {
  return matiereId + ':' + index + ':' + qIndex;
}
