const TAGS = {'🟣':'Manhwa','🟨':'Light novel','✅':'Lecture terminée','❎':'Lecture en cours','☑':'Animé vu en entier','🔵':'Animé en cours de visionnage',
  '⚪':'Live action vu entièrement','⬜':'Live action en cours de visionnage','❌':'Collection complète','🔴':'Collection en cours d’acquisition','🔶':'À acheter','🌟':'Favori'};
const $ = id => document.getElementById(id);
const simple = t => t.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
let oeuvres = [];

const a = (o, signes) => [...signes].some(c => o.ligne.includes(c));
const livre = o => !a(o, '🟣🟨') && a(o, '✅❎❌🔴🔶');
const TYPES = { manga: livre, manhwa: o => a(o, '🟣'), ln: o => a(o, '🟨'), anime: o => a(o, '☑🔵'), live: o => a(o, '⚪⬜') };
// Signes « terminé » et « commencé » selon le type choisi
const SIGNES = { '': ['✅☑⚪', '❎🔵⬜'], anime: ['☑', '🔵'], live: ['⚪', '⬜'] };
const LECTURE = ['✅', '❎'];

function garder(o) {
  const type = $('type').value, etat = $('etat').value, acq = $('acq').value;
  if (type && !TYPES[type](o)) return false;
  if (etat && !a(o, (SIGNES[type] || LECTURE)[etat === 'fini' ? 0 : 1])) return false;
  if (acq === 'non') return (livre(o) || a(o, '🟣🟨')) && !a(o, '❌🔴🔶');
  return !acq || a(o, acq);
}

function afficher() {
  const q = simple($('q').value.trim()), t = $('t').value;
  const filtre = ['type', 'etat', 'acq'].some(id => $(id).value);
  const vues = oeuvres.filter(o => simple(o.titre).includes(q) && garder(o));
  const tris = { num: (a, b) => a.num - b.num, inv: (a, b) => b.num - a.num,
    az: (a, b) => a.titre.localeCompare(b.titre, 'fr', { numeric: true }),
    za: (a, b) => b.titre.localeCompare(a.titre, 'fr', { numeric: true }) };
  vues.sort(tris[t]);
  // Sans recherche ni filtre, les favoris passent toujours en tête
  if (!q && !filtre) {
    const rang = o => { const i = FAVORIS.indexOf(o.titre); return i < 0 ? FAVORIS.length : i; };
    vues.sort((a, b) => rang(a) - rang(b));
  }
  $('nb').textContent = vues.length + ' titre(s)';
  $('liste').replaceChildren(...vues.map(o => {
    const li = document.createElement('li'), s = document.createElement('small');
    s.textContent = Object.keys(TAGS).filter(k => o.ligne.includes(k)).map(k => TAGS[k]).join(' · ');
    const cle = Object.keys(IMAGES).filter(k => o.titre === k || o.titre.startsWith(k + ' ') || o.titre.startsWith(k + ':'))
      .sort((x, y) => y.length - x.length)[0];
    if (cle) {
      const { image, page, credit } = IMAGES[cle];
      const lien = document.createElement('a'), img = document.createElement('img'), c = document.createElement('small');
      Object.assign(lien, { href: page, target: '_blank', rel: 'noopener noreferrer', className: 'vignette' });
      Object.assign(img, { src: image, alt: cle, loading: 'lazy' });
      img.onerror = () => { lien.remove(); c.remove(); };
      c.textContent = credit + ' ';
      lien.append(img);
      li.append(lien, document.createElement('br'), c, document.createElement('br'));
    }
    li.append(o.titre, document.createElement('br'), s);
    return li;
  }));
}

const FAVORIS = ['Usogui', 'After God', 'Kagurabachi'];
oeuvres = [...LISTE.matchAll(/^(\d+)\.\s*(.+)$/gm)].map(m => ({
  num: Number(m[1]), ligne: m[2], titre: m[2].replace(/[🟣🟨✅❎☑🔵⚪⬜❌🔴🔶🌟\uFE0F]/gu, '').trim()
}));
const lire = re => (LISTE.match(re) || [])[1];
const total = lire(/Total possédé\s*:\s*(\d+)/), coll = lire(/Collectors\s*:\s*(\d+)/);
$('stats').textContent = [total && total + ' volumes possédés', coll && coll + ' collectors'].filter(Boolean).join(' · ');
['q', 'type', 'etat', 'acq', 't'].forEach(id => $(id).oninput = afficher);
afficher();