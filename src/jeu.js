{
const $ = id => document.getElementById(id);
const CLE = 'jeux-mamie';
const THEMES = [].concat(...Object.keys(BANQUE).map(f => Object.keys(BANQUE[f]).map(nom => ({ f, nom, mots: BANQUE[f][nom].split(', ') }))));
let memo = { niveau: 0, finies: {}, rang: {}, trouves: null, dames: null };
const garder = () => { try { localStorage.setItem(CLE, JSON.stringify(memo)); } catch (e) {} };

/* ---------- Navigation ---------- */
const VUES = { accueil: 'accueil', themes: 'themes', grille: 'grilleVue', dames: 'dames', fleches: 'flechesListe', fleche: 'flecheVue', memory: 'memory' };
function montrer() {
  let v = location.hash.slice(1);
  if (!VUES[v] || (v === 'grille' && !memo.trouves) || (v === 'fleche' && !memo.fl)) v = 'accueil';
  for (const k in VUES) $(VUES[k]).hidden = k !== v;
  $('bravo').hidden = $('dRegles').hidden = true;
  scrollTo(0, 0);
  if (v === 'themes') dessinerThemes();
  if (v === 'grille') ouvrirGrille();
  if (v === 'memory') ouvrirMemory();
  if (v === 'fleches') listeFleches();
  if (v === 'fleche') ouvrirFleche();
  if (v === 'dames') entrerDames(); else jeton++;
  tailler();
}
// Donne au plateau la plus grande taille possible sans avoir à faire défiler la page.
function tailler() {
  const L = document.documentElement.clientWidth, H = window.innerHeight;
  if (!$('flecheVue').hidden) taillerFleche(L, H);
  if (!$('memory').hidden) taillerMemory(L, H);
  for (const id of ['grilleVue', 'dames']) {
    const v = $(id);
    if (v.hidden) continue;
    const large = L >= 820 && L > H, tete = v.querySelector('header').offsetHeight;
    v.className = large ? 'jeu large' : 'jeu';
    const place = large ? Math.min(L * .57, H - tete - 30) : Math.min(700, L - 24, Math.max(290, H - tete - v.querySelector('aside').offsetHeight - 46));
    const cote = Math.floor(place / 10) * 10;
    v.querySelector('.cadre').style.width = cote + 'px';
    if (id === 'dames') $('damier').style.height = cote - 20 + 'px';
    else {
      $('grille').style.height = cote + 'px';
      $('cases').style.fontSize = cote * .068 + 'px';
      $('cases').style.lineHeight = (cote - 8) / 10 + 'px';
    }
  }
}
const aller = v => { if (location.hash === '#' + v) montrer(); else location.hash = v; };
for (const b of document.querySelectorAll('[data-va]')) b.onclick = () => aller(b.dataset.va);
$('versMots').onclick = () => aller('themes');
$('versFleches').onclick = () => aller('fleches');
$('versMemory').onclick = () => aller('memory');
$('versDames').onclick = () => aller('dames');

function boite(titre, texte, oui, faire, non, sinon) {
  $('bravoTitre').textContent = titre; $('bravoTexte').textContent = texte;
  $('bravoOui').textContent = oui; $('bravoNon').textContent = non;
  $('bravoOui').onclick = () => { $('bravo').hidden = true; faire(); };
  $('bravoNon').onclick = () => { $('bravo').hidden = true; if (sinon) sinon(); };
  $('bravo').hidden = false;
}

/* ---------- Dessins de l'accueil ---------- */
const LETTRES = ['ROSES', 'AMIES', 'NEIGE', 'TARTE', 'BIJOU'];
$('carnet').innerHTML = '<path d="M88 53H286" stroke="#ffc2cb" stroke-width="38" stroke-linecap="round"/><path d="M88 197H286" stroke="#a9dcf5" stroke-width="38" stroke-linecap="round"/>' +
  LETTRES.map((m, l) => [...m].map((x, c) => `<text x="${88 + c * 49.5}" y="${66 + l * 48}">${x}</text>`).join('')).join('');
let mini = '';
for (let l = 0; l < 5; l++) for (let c = 0; c < 5; c++) {
  const x = 70 + c * 52, y = 18 + l * 52, s = (l + c) % 2;
  mini += `<rect x="${x}" y="${y}" width="52" height="52" fill="${s ? '#a8683a' : '#f6e2b8'}"/>`;
  if (s && l !== 2) { const [a, b, d] = l < 2 ? ['#000', '#2c2729', '#6a6063'] : ['#a99a78', '#fffdf6', '#d9cdb2'];
    mini += `<circle cx="${x + 26}" cy="${y + 30}" r="20" fill="${a}"/><circle cx="${x + 26}" cy="${y + 25}" r="20" fill="${b}"/><circle cx="${x + 26}" cy="${y + 25}" r="12" fill="none" stroke="${d}" stroke-width="3"/>`; }
}
$('miniDamier').innerHTML = mini;
const FX = (c, l) => `x="${50 + c * 75}" y="${20 + l * 65}"`;
let mf = '';
for (let l = 0; l < 4; l++) for (let c = 0; c < 4; c++) mf += `<rect ${FX(c, l)} width="75" height="65" fill="${['00', '02', '20', '22'].indexOf('' + l + c) >= 0 ? '#ffe169' : '#fff'}" stroke="#1b1718" stroke-width="3"/>`;
[['A', 1, 0], ['T', 3, 0], ['M', 0, 1], ['I', 1, 1], ['E', 2, 1], ['L', 3, 1], ['L', 1, 2], ['E', 3, 2], ['R', 0, 3], ['E', 1, 3], ['V', 2, 3], ['E', 3, 3]].forEach(x => { mf += `<text x="${90 + x[1] * 75}" y="${67 + x[2] * 65}">${x[0]}</text>`; });
[[0, 0], [2, 0], [0, 2], [2, 2]].forEach(x => { const a = 50 + x[0] * 75, b = 20 + x[1] * 65; mf += `<path d="M${a + 12} ${b + 20}h46M${a + 12} ${b + 32}h34" stroke="#7a6a3a" stroke-width="5"/><path d="M${a + 75} ${b + 22}l13 9-13 9zM${a + 28} ${b + 65}l9 13 9-13z" fill="#b3122b"/>`; });
$('miniFleches').innerHTML = mf;
$('miniMemory').innerHTML = [[62, 14, 0], [206, 14, -1], [62, 156, -1], [206, 156, 0]].map(([x, y, n]) => `<rect x="${x + 6}" y="${y + 8}" width="132" height="132" rx="16" fill="#d7c9cb"/><rect x="${x}" y="${y}" width="132" height="132" rx="16" fill="${n < 0 ? '#b3122b' : '#fff'}" stroke="#1b1718" stroke-width="4"/>` +
  (n < 0 ? `<path d="M${x + 24} ${y + 66}L${x + 66} ${y + 24}L${x + 108} ${y + 66}L${x + 66} ${y + 108}Z" fill="#ffb3bf"/>` : `<g transform="translate(${x + 14} ${y + 14}) scale(1.04)">${IMAGES[n][1]}</g>`)).join('');

/* ---------- Choix du thème ---------- */
const EXPLIQUE = ['Les mots se lisent vers la droite ou vers le bas.', 'Il y a aussi des mots en diagonale.', 'Les mots vont dans tous les sens, même à l\'envers.'];
function dessinerThemes() {
  for (const b of $('nivMots').children) b.setAttribute('aria-pressed', +b.dataset.n === memo.niveau);
  $('explique').textContent = EXPLIQUE[memo.niveau];
  $('familles').innerHTML = Object.keys(BANQUE).map(f => `<h3>${f}</h3><div class="liste">` + THEMES.map((t, i) => {
    const n = memo.finies[i] | 0;
    return t.f !== f ? '' : `<button data-t="${i}">${t.nom}${n ? `<small>${n} grille${n > 1 ? 's' : ''} terminée${n > 1 ? 's' : ''}</small>` : ''}</button>`;
  }).join('') + '</div>').join('');
}
$('nivMots').onclick = e => { const b = e.target.closest('button'); if (b) { memo.niveau = +b.dataset.n; garder(); dessinerThemes(); } };
$('familles').onclick = e => { const b = e.target.closest('button'); if (b) commencer(+b.dataset.t); };
$('hasard').onclick = () => commencer(Math.floor(Math.random() * THEMES.length));

/* ---------- Mots mêlés ---------- */
const TEINTES = ['#ffc2cb', '#a9dcf5', '#c3e8a4', '#ffd98a', '#d9c4f5', '#ffc49b', '#a5e6d8', '#e6dc8b'];
let grille, ancre = null, depart = null, bout = null, minuterie;
function commencer(t) { // reprend la grille en cours si c'est le même thème et le même niveau
  const g = memo.trouves;
  if (!g || g.t !== t || g.niveau !== memo.niveau || g.mots.length >= MOTS_PAR_GRILLE) nouvelleGrille(t);
  aller('grille');
}
function nouvelleGrille(t) {
  const n = memo.rang[t] | 0;
  memo.rang[t] = n + 1;
  memo.trouves = { t, n, niveau: memo.niveau, mots: [] };
  garder();
}
function ouvrirGrille() {
  const g = memo.trouves;
  grille = creerGrille(THEMES[g.t].mots, g.t, g.n, g.niveau);
  ancre = depart = null;
  clearTimeout(minuterie);
  $('titreGrille').textContent = THEMES[g.t].nom;
  $('cases').innerHTML = grille.lettres.map((l, i) => `<span style="left:${i % 10 * 10}%;top:${Math.floor(i / 10) * 10}%">${l}</span>`).join('');
  dessinerGrille(); consigne();
}
const consigne = () => $('msgMots').textContent = ancre !== null ? 'Touchez la dernière lettre' : 'Touchez la première lettre';
function dire(t) { $('msgMots').textContent = t; clearTimeout(minuterie); minuterie = setTimeout(consigne, 3000); }
const trait = (a, b, k) => `<line x1="${a % 10 + .5}" y1="${Math.floor(a / 10) + .5}" x2="${b % 10 + .501}" y2="${Math.floor(b / 10) + .5}" stroke="${k}"/>`;
function dessinerGrille() {
  const f = memo.trouves.mots;
  let s = f.map((x, i) => trait(x.a, x.b, TEINTES[i % 8])).join('');
  if (depart !== null && bout !== null) s += trait(depart, bout, '#ffe169');
  else if (ancre !== null) s += trait(ancre, ancre, '#ffe169');
  $('traits').innerHTML = s;
  $('mots').innerHTML = grille.mots.map(m => `<li class="${f.some(x => x.l === m.l) ? 'ok' : ''}">${m.nom}</li>`).join('');
}
function caseSous(e) {
  const r = $('cases').getBoundingClientRect(), b = v => Math.max(0, Math.min(9, Math.floor(v * 10)));
  return b((e.clientY - r.top) / r.height) * 10 + b((e.clientX - r.left) / r.width);
}
function aligner(a, b) { // ramène le doigt sur la ligne droite ou la diagonale la plus proche
  const la = Math.floor(a / 10), ca = a % 10, dl = Math.floor(b / 10) - la, dc = b % 10 - ca;
  const o = Math.round(Math.atan2(dl, dc) / (Math.PI / 4)) * Math.PI / 4;
  const sl = Math.round(Math.sin(o)), sc = Math.round(Math.cos(o));
  let n = Math.max(Math.abs(dl), Math.abs(dc));
  while (n && !dans(la + sl * n, ca + sc * n)) n--;
  return (la + sl * n) * 10 + ca + sc * n;
}
function lire(a, b) {
  const dl = Math.floor(b / 10) - Math.floor(a / 10), dc = b % 10 - a % 10, n = Math.max(Math.abs(dl), Math.abs(dc));
  let t = '';
  for (let i = 0; i <= n; i++) t += grille.lettres[a + (n ? (dl * 10 + dc) / n * i : 0)];
  return t;
}
function essayer(a, b) {
  const t = lire(a, b), envers = [...t].reverse().join(''), f = memo.trouves.mots;
  const m = grille.mots.find(m => m.l === t || m.l === envers);
  if (!m) return dire('Ce mot n\'est pas dans la liste');
  if (f.some(x => x.l === m.l)) return dire('Vous l\'avez déjà trouvé');
  f.push({ l: m.l, a, b });
  dire('Bravo ! ' + m.nom);
  if (f.length === grille.mots.length) {
    const i = memo.trouves.t;
    memo.finies[i] = (memo.finies[i] | 0) + 1;
    setTimeout(() => { if (!$('grilleVue').hidden) boite('Bravo !', 'Vous avez trouvé tous les mots.', 'Une autre grille', () => { nouvelleGrille(i); ouvrirGrille(); }, 'Changer de thème', () => aller('themes')); }, 900);
  }
  garder();
}
const G = $('grille');
function poser(e) { depart = caseSous(e); bout = null; }
function bouger(e) {
  if (depart === null) return;
  const b = aligner(depart, caseSous(e));
  if (b !== depart || bout !== null) { bout = b; dessinerGrille(); }
}
function lever() {
  if (depart === null) return;
  const a = depart, b = bout;
  depart = bout = null;
  clearTimeout(minuterie);
  if (b !== null && lire(a, b).length > 2) { ancre = null; essayer(a, b); } // glissé du doigt
  else if (ancre === null) { ancre = a; consigne(); }
  else if (ancre === a) { ancre = null; consigne(); }
  else if (aligner(ancre, a) !== a) { ancre = a; consigne(); }
  else { const p = ancre; ancre = null; essayer(p, a); }
  dessinerGrille();
}
function lacher() { depart = bout = null; dessinerGrille(); }
if (window.PointerEvent) {
  G.onpointerdown = e => { if (!e.isPrimary) return; poser(e); try { G.setPointerCapture(e.pointerId); } catch (x) {} };
  G.onpointermove = e => { if (e.isPrimary) bouger(e); };
  G.onpointerup = e => { if (e.isPrimary) lever(); };
  G.onpointercancel = lacher;
} else { // iPad avant iOS 13
  const doigt = f => e => { e.preventDefault(); f(e.changedTouches[0]); };
  G.addEventListener('touchstart', doigt(t => { if (depart === null) poser(t); }), { passive: false });
  G.addEventListener('touchmove', doigt(bouger), { passive: false });
  G.addEventListener('touchend', doigt(lever), { passive: false });
  G.addEventListener('touchcancel', lacher);
}
$('indice').onclick = () => {
  const m = grille.mots.find(m => !memo.trouves.mots.some(x => x.l === m.l));
  if (!m) return;
  for (const x of $('cases').querySelectorAll('.indice')) x.classList.remove('indice');
  const c = $('cases').children[m.debut];
  c.classList.add('indice');
  setTimeout(() => c.classList.remove('indice'), 4000);
  dire('« ' + m.nom + ' » commence ici');
};
$('autre').onclick = () => { nouvelleGrille(memo.trouves.t); ouvrirGrille(); };

/* ---------- Jeu de dames ---------- */
let D, choix = null, etape = 0, possibles = [], jeton = 0, occupe = false;
const COURONNE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 7l5 4 5-8 5 8 5-4-2 11H4zM4 20h16v2H4z"/></svg>';
const neuve = () => ({ b: plateauInitial(), camp: 1, passe: [], niveau: D ? D.niveau : 0, adeux: !!D && D.adeux, calme: 0, vues: {}, trace: [], fin: '' });
const sauver = () => { memo.dames = D; garder(); };
function entrerDames() {
  D = memo.dames || neuve();
  jeton++; tour();
}
function tour() {
  occupe = false; choix = null; etape = 0;
  possibles = D.fin ? [] : coups(D.b, D.camp);
  if (!D.fin && !possibles.length) {
    D.fin = D.adeux ? (D.camp === 1 ? 'Les noirs ont gagné !' : 'Les blancs ont gagné !') : D.camp === 1 ? 'L\'ordinateur a gagné' : 'Vous avez gagné !';
    finir();
  } else if (!D.fin && (D.calme >= 50 || D.vues[D.b.join() + D.camp] >= 3)) { D.fin = 'Partie nulle'; possibles = []; finir(); }
  sauver(); dessinerDames();
  if (!D.fin && !D.adeux && D.camp === -1) {
    occupe = true; dessinerDames();
    const j = jeton;
    setTimeout(() => { if (j === jeton) appliquer(choisirCoup(D.b, -1, D.niveau)); }, 700);
  }
}
function finir() {
  const j = jeton;
  setTimeout(() => { if (j === jeton) boite(D.fin, D.fin === 'Vous avez gagné !' ? 'Bravo, belle partie !' : D.fin === 'Partie nulle' ? 'Personne n\'a gagné cette fois.' : 'Merci pour cette partie.', 'Rejouer', recommencer, 'Voir le damier'); }, 700);
}
function recommencer() { jeton++; D = neuve(); tour(); }
function textes() {
  if (D.fin) return D.fin;
  if (occupe) return D.adeux ? '...' : D.camp === -1 ? 'L\'ordinateur joue...' : '...';
  if (choix !== null) return etape ? 'Continuez la prise' : 'Touchez un rond jaune';
  const qui = D.adeux ? (D.camp === 1 ? 'Aux blancs' : 'Aux noirs') : 'À vous';
  return possibles[0].pris.length ? qui + ' : il faut prendre !' : qui + ' de jouer';
}
const NOMS = { 1: 'pion blanc', 2: 'dame blanche', '-1': 'pion noir', '-2': 'dame noire' };
function dessinerDames(b = D.b, pris = []) {
  const libre = !occupe && !D.fin;
  const actifs = libre ? possibles.filter(m => choix === null || choix.indexOf(m) >= 0) : [];
  const buts = choix ? new Set(actifs.map(m => m.chemin[etape + 1])) : new Set();
  const peut = new Set(libre && !etape ? possibles.map(m => m.chemin[0]) : []);
  const ici = choix ? choix[0].chemin[etape] : -1;
  const focus = document.activeElement && document.activeElement.getAttribute('data-c');
  $('damier').innerHTML = b.map((p, i) => {
    if ((Math.floor(i / 10) + i) % 2 === 0) return '';
    const k = [D.trace.includes(i) && 'trace', buts.has(i) && 'but', peut.has(i) && 'peut', i === ici && 'choisi', pris.includes(i) && 'pris'].filter(Boolean).join(' ');
    return `<button data-c="${i}" style="left:${i % 10 * 10}%;top:${Math.floor(i / 10) * 10}%" class="${k}" aria-label="ligne ${Math.floor(i / 10) + 1}, colonne ${i % 10 + 1}, ${NOMS[p] || 'vide'}${buts.has(i) ? ', case possible' : ''}">${p ? `<span class="pion ${p > 0 ? 'b' : 'n'}">${p === 2 || p === -2 ? COURONNE : ''}</span>` : ''}</button>`;
  }).join('');
  if (focus) $('damier').querySelector(`[data-c="${focus}"]`).focus({ preventScroll: true });
  $('nbB').textContent = b.filter(p => p > 0).length; $('nbN').textContent = b.filter(p => p < 0).length;
  $('msgDames').textContent = textes();
  for (const x of $('nivDames').children) x.setAttribute('aria-pressed', +x.dataset.n === D.niveau);
  $('nivDames').hidden = D.adeux;
  $('adeux').textContent = D.adeux ? 'Contre l\'ordinateur' : 'Jouer à deux';
  $('annuler').disabled = !D.passe.length || (occupe && D.camp === 1);
}
const attendre = ms => new Promise(r => setTimeout(r, ms));
// Montre le déplacement case par case, puis enregistre le coup. "de" : étapes déjà montrées.
async function appliquer(m, de = 0) {
  const j = jeton;
  occupe = true; choix = null;
  if (!await glisser(m, de, m.chemin.length - 1, j)) return;
  D.passe.push({ b: D.b, camp: D.camp, calme: D.calme, trace: D.trace });
  if (D.passe.length > 60) D.passe.shift();
  const pion = Math.abs(D.b[m.chemin[0]]) === 1;
  D.b = jouer(D.b, m); D.trace = [m.chemin[0], m.chemin[m.chemin.length - 1]];
  D.camp = -D.camp;
  if (pion || m.pris.length) { D.calme = 0; D.vues = {}; } else D.calme++;
  const cle = D.b.join() + D.camp;
  D.vues[cle] = (D.vues[cle] | 0) + 1;
  tour();
}
function pose(m, k) { const b = D.b.slice(); b[m.chemin[k]] = b[m.chemin[0]]; if (k) b[m.chemin[0]] = m.chemin[k] === m.chemin[0] ? b[m.chemin[0]] : 0; return b; }
async function glisser(m, de, a, j) {
  for (let k = de; k < a; k++) {
    dessinerDames(pose(m, k), m.pris.slice(0, k));
    const x = m.chemin[k], y = m.chemin[k + 1], bouton = $('damier').querySelector(`[data-c="${x}"]`), el = bouton.firstElementChild, c = $('damier').clientWidth / 10;
    bouton.style.zIndex = 5;
    el.getBoundingClientRect();
    el.style.transform = `translate(${(y % 10 - x % 10) * c}px,${(Math.floor(y / 10) - Math.floor(x / 10)) * c}px)`;
    await attendre(560);
    if (j !== jeton) return false;
  }
  return true;
}
$('damier').onclick = async e => {
  const el = e.target.closest('button');
  if (!el || occupe || D.fin) return;
  const c = +el.dataset.c;
  if (choix) {
    const suite = choix.filter(m => m.chemin[etape + 1] === c);
    if (suite.length) {
      const m = suite[0];
      if (suite.length === 1 || m.chemin.length === etape + 2) return appliquer(m, etape);
      const j = jeton;
      occupe = true;
      if (!await glisser(m, etape, etape + 1, j)) return;
      occupe = false; etape++; choix = suite;
      return dessinerDames(pose(m, etape), m.pris.slice(0, etape));
    }
  }
  if (etape) return;
  const miens = possibles.filter(m => m.chemin[0] === c);
  choix = miens.length && !(choix && choix[0].chemin[0] === c) ? miens : null;
  dessinerDames();
  if (!miens.length && D.b[c] * D.camp > 0) $('msgDames').textContent = possibles[0].pris.length ? 'Il faut prendre avec un pion entouré de jaune' : 'Ce pion est bloqué';
};
$('annuler').onclick = () => {
  if (!D.passe.length) return;
  jeton++;
  let p;
  do p = D.passe.pop(); while (!D.adeux && p.camp === -1 && D.passe.length);
  Object.assign(D, p, { fin: '', vues: {} });
  tour();
};
$('nivDames').onclick = e => { const b = e.target.closest('button'); if (b) { D.niveau = +b.dataset.n; sauver(); for (const x of $('nivDames').children) x.setAttribute('aria-pressed', x === b); } };
$('adeux').onclick = () => { jeton++; D.adeux = !D.adeux; tour(); tailler(); };
$('nouvelle').onclick = () => { if (!D.passe.length || D.fin) recommencer(); else boite('Recommencer ?', 'La partie en cours sera effacée.', 'Oui, recommencer', recommencer, 'Non, continuer'); };
$('regles').onclick = () => $('dRegles').hidden = false;
$('fermeRegles').onclick = () => $('dRegles').hidden = true;

/* ---------- Mots fléchés ---------- */
// Une grille = 8 colonnes x 7 lignes. Chaque entrée : case de la définition | sens | MOT | définition.
// Sens : h à droite, v en bas, H en dessous puis vers la droite, V à droite puis vers le bas.
const LF = 8, HF = 7, GF = GRILLES.map(g => g.map(e => {
  const [c, t, mot, def] = e.split('|'), a = +c, sort = t === 'h' || t === 'V', pas = t === 'h' || t === 'H' ? 1 : LF;
  const debut = sort ? a + 1 : a + LF;
  return { c: a, sort, coude: t === 'H' || t === 'V', pas, mot, def, cases: [...mot].map((x, i) => debut + i * pas) };
}));
let nf = 0, F, actif = 0, curseur = 0, fautes = [], avis = '', minF;
const lettresF = () => { const f = memo.fl; if (!f.g[nf]) f.g[nf] = Array(LF * HF + 1).join(' '); return f.g[nf]; };
function ecrire(i, l) { const s = lettresF(); memo.fl.g[nf] = s.slice(0, i) + l + s.slice(i + 1); fautes = fautes.filter(x => x !== i); }
function preparerF() { if (!memo.fl) memo.fl = { n: 0, g: {}, ok: {} }; }
function listeFleches() {
  preparerF();
  const f = memo.fl;
  $('reprendre').textContent = (f.g[f.n] ? 'Continuer la grille ' : 'Commencer la grille ') + (f.n + 1);
  $('numeros').innerHTML = GF.map((g, i) => `<button data-g="${i}" class="${f.ok[i] ? 'fini' : f.g[i] && f.g[i].trim() ? 'encours' : ''}" aria-label="Grille ${i + 1}${f.ok[i] ? ', terminée' : ''}">${i + 1}${f.ok[i] ? ' ✓' : ''}</button>`).join('');
}
function choisirGrille(n) { memo.fl.n = n; garder(); aller('fleche'); }
$('numeros').onclick = e => { const b = e.target.closest('button'); if (b) choisirGrille(+b.dataset.g); };
$('reprendre').onclick = () => choisirGrille(memo.fl.n);
function ouvrirFleche() {
  nf = memo.fl.n; F = GF[nf]; fautes = []; avis = '';
  if (memo.fl.ok[nf]) { delete memo.fl.ok[nf]; delete memo.fl.g[nf]; } // une grille finie se rejoue à neuf
  $('titreFleche').textContent = 'Grille ' + (nf + 1);
  const parCase = {};
  F.forEach((m, i) => (parCase[m.c] = parCase[m.c] || []).push(i));
  let h = '';
  for (let i = 0; i < LF * HF; i++) {
    const pos = `left:${i % LF * 12.5}%;top:${Math.floor(i / LF) * 100 / HF}%`;
    const d = parCase[i];
    if (d) {
      d.sort((a, b) => F[b].sort - F[a].sort);
      h += `<div class="def${d.length > 1 ? ' deux' : ''}" style="${pos}">` + d.map(k => `<button data-m="${k}"><span lang="fr">${F[k].def}</span></button>`).join('') + '</div>';
    } else h += `<button class="lettre" data-i="${i}" style="${pos}"><b></b></button>`;
  }
  $('tableau').innerHTML = h;
  // Petites flèches, dessinées à l'entrée de chaque mot
  for (const c in parCase) parCase[c].forEach((k, rang) => {
    const m = F[k], memeCote = parCase[c].length > 1 && F[parCase[c][0]].sort === F[parCase[c][1]].sort;
    const s = document.createElement('i');
    const p = parCase[c].length > 1 && (m.sort || memeCote) ? (rang ? 75 : 25) : 50;
    s.className = m.sort ? 'gauche' : 'haut';
    s.style[m.sort ? 'top' : 'left'] = p + '%';
    s.innerHTML = '<svg viewBox="0 0 20 20"><path d="' + (m.coude ? (m.sort ? 'M0 6H10V11' : 'M6 0V10H11') : (m.sort ? 'M0 10H9' : 'M10 0V9')) + '" fill="none" stroke="currentColor" stroke-width="3"/><path d="' +
      (m.coude ? (m.sort ? 'M4 10H16L10 19Z' : 'M10 4V16L19 10Z') : (m.sort ? 'M8 4V16L18 10Z' : 'M4 8H16L10 18Z')) + '" fill="currentColor"/></svg>';
    $('tableau').querySelector(`[data-i="${m.cases[0]}"]`).appendChild(s);
  });
  const libre = F.findIndex(m => !plein(m));
  activer(libre < 0 ? 0 : libre);
}
const plein = m => m.cases.every(i => lettresF()[i] !== ' ');
function activer(k, i) {
  actif = k; avis = '';
  const m = F[k], vide = m.cases.filter(x => lettresF()[x] === ' ')[0];
  curseur = i !== undefined ? i : vide !== undefined ? vide : m.cases[0];
  dessinerFleche();
}
function dessinerFleche() {
  const m = F[actif], s = lettresF();
  for (const b of $('tableau').querySelectorAll('.lettre')) {
    const i = +b.dataset.i;
    b.firstChild.textContent = s[i];
    b.className = 'lettre' + (i === curseur ? ' ici' : m.cases.indexOf(i) >= 0 ? ' mot' : '') + (fautes.indexOf(i) >= 0 ? ' faute' : '');
    b.setAttribute('aria-label', `ligne ${Math.floor(i / LF) + 1}, colonne ${i % LF + 1}, ${s[i] === ' ' ? 'vide' : s[i]}`);
  }
  for (const b of $('tableau').querySelectorAll('[data-m]')) b.className = +b.dataset.m === actif ? 'actif' : '';
  $('defGrande').innerHTML = avis || `${m.def} <small>${m.mot.length} lettres</small>`;
}
function annoncer(t) { avis = t; dessinerFleche(); clearTimeout(minF); minF = setTimeout(() => { avis = ''; if (F) dessinerFleche(); }, 3500); }
// Taille des cases, puis plus gros texte possible dans chaque définition
function taillerFleche(L, H) {
  const v = $('flecheVue'), large = L >= 820 && L > H, tete = v.querySelector('header').offsetHeight;
  v.className = large ? 'jeu large' : 'jeu';
  const haut = large ? H - tete - 30 : Math.max(290, H - tete - v.querySelector('aside').offsetHeight - 44);
  const c = Math.floor(Math.min(haut / HF, (large ? L - 390 : L - 20) / LF));
  const cadre = v.querySelector('.cadre');
  cadre.style.width = c * LF + 4 + 'px';
  $('tableau').style.height = c * HF + 'px';
  $('tableau').style.fontSize = c * .6 + 'px';
  for (const b of $('tableau').querySelectorAll('[data-m]')) {
    const t = b.firstChild;
    let p = Math.min(22, Math.round(c * .24));
    do t.style.fontSize = p + 'px'; while ((t.offsetHeight > b.clientHeight - 1 || t.scrollWidth > t.clientWidth) && --p > 8);
  }
}
$('tableau').onclick = e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.m) return activer(+b.dataset.m);
  const i = +b.dataset.i, mots = F.map((m, k) => k).filter(k => F[k].cases.indexOf(i) >= 0);
  // second appui sur la même case : on change de sens
  let k = mots.indexOf(actif) >= 0 ? actif : mots[0];
  if (i === curseur && mots.length > 1) k = mots[(mots.indexOf(actif) + 1) % mots.length];
  activer(k, i);
};
function avancer(d) {
  let k = actif;
  for (let n = 0; n < F.length; n++) { k = (k + d + F.length) % F.length; if (!plein(F[k])) return activer(k); }
  activer((actif + d + F.length) % F.length);
}
$('defAvant').onclick = () => avancer(-1);
$('defApres').onclick = () => avancer(1);
function taper(l) {
  ecrire(curseur, l); avis = '';
  const c = F[actif].cases, p = c.indexOf(curseur);
  if (p < c.length - 1) curseur = c[p + 1];
  finFleche(); garder(); dessinerFleche();
}
function effacer() {
  const c = F[actif].cases, p = c.indexOf(curseur);
  avis = '';
  if (lettresF()[curseur] === ' ' && p > 0) curseur = c[p - 1];
  ecrire(curseur, ' '); garder(); dessinerFleche();
}
function erreursF() {
  const s = lettresF(), r = [];
  F.forEach(m => m.cases.forEach((i, k) => { if (s[i] !== m.mot[k] && r.indexOf(i) < 0) r.push(i); }));
  return r;
}
function finFleche() {
  const e = erreursF();
  if (!e.length && !memo.fl.ok[nf]) {
    memo.fl.ok[nf] = 1;
    const suite = GF.findIndex((g, i) => i > nf && !memo.fl.ok[i]), n = suite < 0 ? (nf + 1) % GF.length : suite, ici = nf;
    memo.fl.n = n;
    setTimeout(() => { if (!$('flecheVue').hidden && nf === ici) boite('Bravo !', 'La grille est juste, sans aucune erreur.', 'Grille suivante', () => choisirGrille(n), 'Choisir une grille', () => aller('fleches')); }, 700);
  } else if (e.length && lettresF().split('').filter(x => x !== ' ').length === LF * HF - $('tableau').querySelectorAll('.def').length) annoncer('Presque ! Touchez « Vérifier » pour voir les erreurs');
}
$('verifier').onclick = () => {
  const s = lettresF();
  fautes = erreursF().filter(i => s[i] !== ' ');
  annoncer(fautes.length ? (fautes.length > 1 ? fautes.length + ' lettres à revoir, en rouge' : 'Une lettre à revoir, en rouge') : 'Tout est juste pour l\'instant');
};
$('uneLettre').onclick = () => { const m = F[actif]; taper(m.mot[m.cases.indexOf(curseur)]); };
$('clavier').innerHTML = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'].map(l => `<button data-l="${l}">${l}</button>`).join('') + '<button data-l="" class="long">Effacer</button>';
$('clavier').onclick = e => { const b = e.target.closest('button'); if (b) b.dataset.l ? taper(b.dataset.l) : effacer(); };
document.addEventListener('keydown', e => {
  if ($('flecheVue').hidden || !$('bravo').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^[a-z]$/i.test(e.key)) taper(e.key.toUpperCase());
  else if (e.key === 'Backspace') { e.preventDefault(); effacer(); }
});

/* ---------- Memory ---------- */
// memo.mem = { niv, cartes: [numéros d'images], ok: [1 si trouvée], coups }
const PLATEAUX = [[4, 3], [4, 4], [5, 4]]; // colonnes x lignes
let vues = [], montre = 0, finMem;
const image = n => `<svg viewBox="0 0 100 100" aria-hidden="true">${IMAGES[n][1]}</svg>`;
function nouveauMemory() {
  const niv = memo.mem ? memo.mem.niv : 0, avant = memo.mem ? memo.mem.cartes : [];
  const n = PLATEAUX[niv][0] * PLATEAUX[niv][1] / 2;
  // d'abord les images absentes de la partie précédente, pour varier
  const tas = melange(IMAGES.map((x, i) => i), Math.random), choix = tas.filter(i => avant.indexOf(i) < 0).concat(tas.filter(i => avant.indexOf(i) >= 0)).slice(0, n);
  memo.mem = { niv, cartes: melange(choix.concat(choix), Math.random), ok: [], coups: 0 };
  garder(); ouvrirMemory();
}
function ouvrirMemory() {
  if (!memo.mem || memo.mem.cartes.every((c, i) => memo.mem.ok[i])) return nouveauMemory();
  clearTimeout(montre); clearTimeout(finMem); montre = 0; vues = [];
  $('cartes').innerHTML = memo.mem.cartes.map((c, i) => `<button data-i="${i}"></button>`).join('');
  for (const b of $('nivMemory').children) b.setAttribute('aria-pressed', +b.dataset.n === memo.mem.niv);
  dessinerMemory('Touchez deux cartes');
  tailler();
}
function dessinerMemory(texte) {
  const m = memo.mem;
  for (const b of $('cartes').children) {
    const i = +b.dataset.i, vue = montre || m.ok[i] || vues.indexOf(i) >= 0;
    const c = (vue ? 'vue' : 'dos') + (m.ok[i] ? ' paire' : '');
    if (b.className !== c) {
      b.innerHTML = vue ? image(m.cartes[i]) : '<span class="vichy"></span>';
      b.className = c;
    }
    b.setAttribute('aria-label', `Carte ${i + 1} : ${vue ? IMAGES[m.cartes[i]][0] : 'cachée'}`);
  }
  $('msgMemory').textContent = texte;
  $('pairesMemory').textContent = `Paires trouvées : ${m.ok.filter(x => x).length / 2} sur ${m.cartes.length / 2}`;
}
$('cartes').onclick = e => {
  const b = e.target.closest('button'), m = memo.mem;
  if (!b || montre) return;
  const i = +b.dataset.i;
  if (m.ok[i] || (vues.length === 1 && vues[0] === i)) return;
  // Deux cartes différentes restent visibles tant qu'on n'en touche pas une autre : aucun délai à respecter.
  if (vues.length === 2) vues = [];
  vues.push(i);
  const nom = IMAGES[m.cartes[i]][0];
  if (vues.length === 1) return dessinerMemory(nom + ' : où est l\'autre\u00a0?');
  m.coups++;
  if (m.cartes[vues[0]] !== m.cartes[i]) { garder(); return dessinerMemory('Pas pareil. Retenez-les, puis touchez une carte'); }
  m.ok[vues[0]] = m.ok[i] = 1;
  vues = [];
  garder();
  dessinerMemory('Bravo, une paire !');
  if (m.cartes.every((c, k) => m.ok[k])) finMem = setTimeout(() => {
    if (!$('memory').hidden) boite('Bravo !', `Vous avez trouvé les ${m.cartes.length / 2} paires en ${m.coups} coups.`, 'Rejouer', nouveauMemory, 'Accueil', () => aller('accueil'));
  }, 1200);
};
$('nivMemory').onclick = e => { const b = e.target.closest('button'); if (b && +b.dataset.n !== memo.mem.niv) { memo.mem.niv = +b.dataset.n; nouveauMemory(); } };
$('nouveauMemory').onclick = nouveauMemory;
$('montrer').onclick = () => {
  if (montre) return;
  vues = [];
  montre = setTimeout(() => { montre = 0; if (!$('memory').hidden) dessinerMemory('Touchez deux cartes'); }, 4000);
  dessinerMemory('Regardez bien…');
};
function taillerMemory(L, H) {
  const v = $('memory'), large = L >= 820 && L > H, tete = v.querySelector('header').offsetHeight;
  v.className = large ? 'jeu large' : 'jeu';
  const [C, R] = PLATEAUX[memo.mem.niv];
  const haut = large ? H - tete - 28 : Math.max(300, H - tete - v.querySelector('aside').offsetHeight - 42);
  const c = Math.floor(Math.min(haut / R, (large ? L - 290 : L - 20) / C, 230));
  v.querySelector('.cadre').style.width = c * C + 'px';
  $('cartes').style.height = c * R + 'px';
  for (const b of $('cartes').children) {
    const i = +b.dataset.i;
    b.style.width = b.style.height = c - 10 + 'px';
    b.style.left = i % C * c + 5 + 'px';
    b.style.top = Math.floor(i / C) * c + 5 + 'px';
  }
}

/* ---------- Démarrage ---------- */
const demarrer = () => {
  try { Object.assign(memo, JSON.parse(localStorage.getItem(CLE)) || {}); } catch (e) {}
  addEventListener('hashchange', montrer);
  addEventListener('resize', tailler);
  addEventListener('load', tailler);
  document.addEventListener('touchstart', () => {}, false); // active l'effet d'appui sur iPad
  montrer();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
};
demarrer();
}
