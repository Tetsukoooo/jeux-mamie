// Logique des jeux, sans affichage.

/* ---------- Mots mêlés ---------- */
const TAILLE = 8, MOTS_PAR_GRILLE = 6; // peu de lettres, donc de très grosses lettres
const ACCENTS = { œ: 'oe', à: 'a', â: 'a', ä: 'a', ç: 'c', é: 'e', è: 'e', ê: 'e', ë: 'e', î: 'i', ï: 'i', ô: 'o', ö: 'o', ù: 'u', û: 'u', ü: 'u' };
const lettres = m => m.toLowerCase().replace(/[^a-z]/g, x => ACCENTS[x] || '').toUpperCase();

function hasard(graine) { // générateur reproductible : même graine, même grille
  let a = Math.imul(graine + 1, 2654435761) >>> 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function melange(t, r) {
  t = t.slice();
  for (let i = t.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [t[i], t[j]] = [t[j], t[i]]; }
  return t;
}
const SENS = [
  [[0, 1], [1, 0]],
  [[0, 1], [1, 0], [1, 1], [-1, 1]],
  [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]]
];
const INTERDITS = /PUTE|MERDE|SALOPE|ENCUL|BITE|COUILLE|NAZI|CONNE|CONNA|PUTAIN|CHATTE|NIQUE|MORT|SEXE/;

// numero : 0, 1, 2... Presque tous les mots courts d'un thème servent avant de revenir, dans un autre mélange.
function creerGrille(mots, theme, numero, niveau) {
  const courts = mots.filter(m => lettres(m).length <= TAILLE), lots = Math.floor(courts.length / MOTS_PAR_GRILLE);
  const paquet = Math.floor(numero / lots), part = numero % lots;
  const rp = hasard(theme * 1000 + paquet), choisis = [];
  // Mots distribués par longueur, pour que chaque grille ait des mots courts et longs.
  const tries = melange(courts, rp).slice(0, lots * MOTS_PAR_GRILLE).sort((a, b) => lettres(b).length - lettres(a).length);
  for (let i = 0; i < tries.length; i += lots) choisis.push(melange(tries.slice(i, i + lots), rp)[part]);
  const r = hasard(500000 + theme * 9000 + numero * 3 + niveau);
  const liste = melange(choisis, r).map(m => ({ nom: m, l: lettres(m) }));
  const ordre = liste.slice().sort((a, b) => b.l.length - a.l.length);
  for (let essai = 0; essai < 5000; essai++) {
    const g = Array(TAILLE * TAILLE).fill('');
    let ok = true;
    const couche = r(); // part de mots à l'horizontale, variable selon l'essai
    for (const mot of ordre) {
      const n = mot.l.length, places = [];
      for (const [dl, dc] of SENS[niveau]) for (let l = 0; l < TAILLE; l++) for (let c = 0; c < TAILLE; c++) {
        const fl = l + dl * (n - 1), fc = c + dc * (n - 1);
        if (fl < 0 || fc < 0 || fl >= TAILLE || fc >= TAILLE) continue;
        let bon = true;
        for (let i = 0; i < n && bon; i++) { const v = g[(l + dl * i) * TAILLE + c + dc * i]; bon = !v || v === mot.l[i]; }
        if (bon) places.push([l, c, dl, dc]);
      }
      if (!places.length) { ok = false; break; }
      const h = niveau === 0 && places.filter((v => p => (p[2] === 0) === v)(r() < couche));
      const parmi = h && h.length ? h : places;
      const [l, c, dl, dc] = parmi[Math.floor(r() * parmi.length)];
      for (let i = 0; i < n; i++) g[(l + dl * i) * TAILLE + c + dc * i] = mot.l[i];
      mot.debut = l * TAILLE + c; mot.fin = (l + dl * (n - 1)) * TAILLE + c + dc * (n - 1);
    }
    if (!ok) continue;
    for (let k = 0; k < 20; k++) {
      const p = g.map(v => v || 'EEEAAAIIOUSSNNRRTTLLDMCPBGFHV'[Math.floor(r() * 29)]);
      let texte = lignes(p);
      for (const { l } of liste) texte = texte.split(l).join('-').split([...l].reverse().join('')).join('-');
      if (!INTERDITS.test(texte)) return { lettres: p, mots: liste };
    }
  }
  throw new Error('Grille impossible');
}
function lignes(g) { // toutes les lignes lisibles, dans les deux sens
  const s = [];
  for (const [dl, dc] of SENS[1]) for (let l = 0; l < TAILLE; l++) for (let c = 0; c < TAILLE; c++) {
    if (l - dl >= 0 && l - dl < TAILLE && c - dc >= 0) continue;
    let t = '';
    for (let a = l, b = c; a >= 0 && a < TAILLE && b < TAILLE; a += dl, b += dc) t += g[a * TAILLE + b];
    s.push(t, [...t].reverse().join(''));
  }
  return s.join(' ');
}

/* ---------- Dames, règles françaises ---------- */
// Plateau : 100 cases. 1 pion blanc, 2 dame blanche, -1 pion noir, -2 dame noire. Les blancs montent.
const DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
const dans = (l, c) => l >= 0 && l < 10 && c >= 0 && c < 10;
function plateauInitial() {
  return Array.from({ length: 100 }, (_, i) => {
    const l = Math.floor(i / 10), c = i % 10;
    return (l + c) % 2 === 0 ? 0 : l < 4 ? -1 : l > 5 ? 1 : 0;
  });
}
// Prise obligatoire, et il faut prendre le plus grand nombre de pièces.
function coups(b, camp) {
  let max = 0, prises = [];
  const simples = [];
  for (let s = 0; s < 100; s++) {
    const p = b[s];
    if (p * camp <= 0) continue;
    const dame = p === 2 || p === -2;
    b[s] = 0;
    (function suite(pos, chemin, pris) {
      const l = Math.floor(pos / 10), c = pos % 10;
      let continuePrise = false;
      for (const [dl, dc] of DIAG) {
        let a = l + dl, d = c + dc;
        if (dame) while (dans(a, d) && !b[a * 10 + d]) { a += dl; d += dc; }
        if (!dans(a, d)) continue;
        const x = a * 10 + d;
        if (b[x] * camp >= 0 || pris.includes(x)) continue;
        a += dl; d += dc;
        while (dans(a, d) && !b[a * 10 + d]) {
          continuePrise = true;
          suite(a * 10 + d, [...chemin, a * 10 + d], [...pris, x]);
          if (!dame) break;
          a += dl; d += dc;
        }
      }
      if (!continuePrise && pris.length && pris.length >= max) {
        if (pris.length > max) { max = pris.length; prises = []; }
        prises.push({ chemin, pris });
      }
    })(s, [s], []);
    b[s] = p;
    if (max) continue;
    const l = Math.floor(s / 10), c = s % 10;
    for (const [dl, dc] of DIAG) {
      if (!dame && dl !== -camp) continue;
      let a = l + dl, d = c + dc;
      while (dans(a, d) && !b[a * 10 + d]) {
        simples.push({ chemin: [s, a * 10 + d], pris: [] });
        if (!dame) break;
        a += dl; d += dc;
      }
    }
  }
  return max ? prises : simples;
}
function jouer(b, m) {
  const n = b.slice(), de = m.chemin[0], a = m.chemin[m.chemin.length - 1];
  const p = n[de];
  n[de] = 0;
  for (const x of m.pris) n[x] = 0;
  const l = Math.floor(a / 10);
  n[a] = p === 1 && l === 0 ? 2 : p === -1 && l === 9 ? -2 : p;
  return n;
}
function valeur(b, camp) {
  let v = 0;
  for (let i = 0; i < 100; i++) {
    const p = b[i];
    if (!p) continue;
    const l = Math.floor(i / 10), c = i % 10, centre = c > 1 && c < 8 ? 3 : 0;
    if (p === 1) v += 100 + (9 - l) * 2 + centre + (l === 9 ? 5 : 0);
    else if (p === -1) v -= 100 + l * 2 + centre + (l === 0 ? 5 : 0);
    else v += p > 0 ? 320 : -320;
  }
  return v * camp;
}
// Force de l'ordinateur. prof : coups calculés d'avance ; bruit : hésitation entre deux coups proches ;
// oubli : part des coups joués sans regarder la réponse ; aide : distraction en plus par pion d'avance.
const FORCES = [
  { prof: 1, bruit: 60, oubli: 0.75, aide: 0.2 },
  { prof: 1, bruit: 60, oubli: 0.35, aide: 0.08 },
  { prof: 2, bruit: 20, oubli: 0.12, aide: 0 }
];
function choisirCoup(b, camp, niveau) {
  const tous = coups(b, camp);
  if (tous.length < 2) return tous[0];
  const f = FORCES[niveau], avance = Math.max(0, valeur(b, camp) / 100);
  if (Math.random() < Math.min(0.95, f.oubli + f.aide * avance)) {
    const vite = tous.map(m => ({ m, v: valeur(jouer(b, m), camp) + Math.random() * 20 }));
    return vite.sort((x, y) => y.v - x.v)[0].m;
  }
  const limite = Date.now() + 700, TROP = {};
  function cherche(b, camp, prof, alpha, beta, ply) {
    if (Date.now() > limite) throw TROP;
    const ms = coups(b, camp);
    if (!ms.length) return -10000 + ply;
    if (prof <= 0 && !ms[0].pris.length) return valeur(b, camp);
    for (const m of ms) {
      const v = -cherche(jouer(b, m), -camp, prof - 1, -beta, -alpha, ply + 1);
      if (v > alpha) alpha = v;
      if (alpha >= beta) break;
    }
    return alpha;
  }
  let notes = tous.map(m => ({ m, v: 0 }));
  try {
    for (let p = 1; p <= f.prof; p++) {
      const n = [];
      for (const { m } of notes) n.push({ m, v: -cherche(jouer(b, m), -camp, p - 1, -99999, 99999, 1) });
      notes = n.sort((x, y) => y.v - x.v);
    }
  } catch (e) { if (e !== TROP) throw e; }
  for (const n of notes) n.v += Math.random() * f.bruit;
  return notes.sort((x, y) => y.v - x.v)[0].m;
}
if (typeof module !== 'undefined') module.exports = { creerGrille, lettres, plateauInitial, coups, jouer, choisirCoup, TAILLE };
