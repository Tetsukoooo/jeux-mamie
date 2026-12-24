var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
var __read = (this && this.__read) || function (o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
};
var __values = (this && this.__values) || function(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
// Logique des jeux, sans affichage.
var e_1, _a;
var _this = this;
/* ---------- Mots mêlés ---------- */
var TAILLE = 10, MOTS_PAR_GRILLE = 8;
var ACCENTS = { œ: 'oe', à: 'a', â: 'a', ä: 'a', ç: 'c', é: 'e', è: 'e', ê: 'e', ë: 'e', î: 'i', ï: 'i', ô: 'o', ö: 'o', ù: 'u', û: 'u', ü: 'u' };
var lettres = function (m) { return m.toLowerCase().replace(/[^a-z]/g, function (x) { return ACCENTS[x] || ''; }).toUpperCase(); };
function hasard(graine) {
    var a = Math.imul(graine + 1, 2654435761) >>> 0;
    return function () {
        a = (a + 0x6D2B79F5) | 0;
        var t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
function melange(t, r) {
    var _a;
    t = t.slice();
    for (var i = t.length - 1; i > 0; i--) {
        var j = Math.floor(r() * (i + 1));
        _a = __read([t[j], t[i]], 2), t[i] = _a[0], t[j] = _a[1];
    }
    return t;
}
var SENS = [
    [[0, 1], [1, 0]],
    [[0, 1], [1, 0], [1, 1], [-1, 1]],
    [[0, 1], [1, 0], [1, 1], [-1, 1], [0, -1], [-1, 0], [-1, -1], [1, -1]]
];
var INTERDITS = /PUTE|MERDE|SALOPE|ENCUL|BITE|COUILLE|NAZI|CONNE|CONNA|PUTAIN|CHATTE|NIQUE|MORT|SEXE/;
// numero : 0, 1, 2... Les 24 mots d'un thème servent tous avant de revenir, dans un autre mélange.
function creerGrille(mots, theme, numero, niveau) {
    var e_2, _a, e_3, _b, e_4, _c;
    var paquet = Math.floor(numero / 3), part = numero % 3;
    var rp = hasard(theme * 1000 + paquet), choisis = [];
    // Mots distribués par longueur, trois par trois, pour que chaque grille ait des mots courts et longs.
    var tries = melange(mots, rp).sort(function (a, b) { return lettres(b).length - lettres(a).length; });
    for (var i = 0; i < tries.length; i += 3)
        choisis.push(melange(tries.slice(i, i + 3), rp)[part]);
    var r = hasard(500000 + theme * 9000 + numero * 3 + niveau);
    var liste = melange(choisis, r).map(function (m) { return ({ nom: m, l: lettres(m) }); });
    var ordre = liste.slice().sort(function (a, b) { return b.l.length - a.l.length; });
    for (var essai = 0; essai < 5000; essai++) {
        var g = Array(TAILLE * TAILLE).fill('');
        var ok = true;
        var couche = r(); // part de mots à l'horizontale, variable selon l'essai
        try {
            for (var ordre_1 = (e_2 = void 0, __values(ordre)), ordre_1_1 = ordre_1.next(); !ordre_1_1.done; ordre_1_1 = ordre_1.next()) {
                var mot = ordre_1_1.value;
                var n = mot.l.length, places = [];
                try {
                    for (var _d = (e_3 = void 0, __values(SENS[niveau])), _e = _d.next(); !_e.done; _e = _d.next()) {
                        var _f = __read(_e.value, 2), dl_1 = _f[0], dc_1 = _f[1];
                        for (var l_1 = 0; l_1 < TAILLE; l_1++)
                            for (var c_1 = 0; c_1 < TAILLE; c_1++) {
                                var fl = l_1 + dl_1 * (n - 1), fc = c_1 + dc_1 * (n - 1);
                                if (fl < 0 || fc < 0 || fl >= TAILLE || fc >= TAILLE)
                                    continue;
                                var bon = true;
                                for (var i = 0; i < n && bon; i++) {
                                    var v = g[(l_1 + dl_1 * i) * TAILLE + c_1 + dc_1 * i];
                                    bon = !v || v === mot.l[i];
                                }
                                if (bon)
                                    places.push([l_1, c_1, dl_1, dc_1]);
                            }
                    }
                }
                catch (e_3_1) { e_3 = { error: e_3_1 }; }
                finally {
                    try {
                        if (_e && !_e.done && (_b = _d.return)) _b.call(_d);
                    }
                    finally { if (e_3) throw e_3.error; }
                }
                if (!places.length) {
                    ok = false;
                    break;
                }
                var h = niveau === 0 && places.filter((function (v) { return function (p) { return (p[2] === 0) === v; }; })(r() < couche));
                var parmi = h && h.length ? h : places;
                var _g = __read(parmi[Math.floor(r() * parmi.length)], 4), l = _g[0], c = _g[1], dl = _g[2], dc = _g[3];
                for (var i = 0; i < n; i++)
                    g[(l + dl * i) * TAILLE + c + dc * i] = mot.l[i];
                mot.debut = l * TAILLE + c;
                mot.fin = (l + dl * (n - 1)) * TAILLE + c + dc * (n - 1);
            }
        }
        catch (e_2_1) { e_2 = { error: e_2_1 }; }
        finally {
            try {
                if (ordre_1_1 && !ordre_1_1.done && (_a = ordre_1.return)) _a.call(ordre_1);
            }
            finally { if (e_2) throw e_2.error; }
        }
        if (!ok)
            continue;
        for (var k = 0; k < 20; k++) {
            var p = g.map(function (v) { return v || 'EEEAAAIIOUSSNNRRTTLLDMCPBGFHV'[Math.floor(r() * 29)]; });
            var texte = lignes(p);
            try {
                for (var liste_1 = (e_4 = void 0, __values(liste)), liste_1_1 = liste_1.next(); !liste_1_1.done; liste_1_1 = liste_1.next()) {
                    var l = liste_1_1.value.l;
                    texte = texte.split(l).join('-').split(__spreadArray([], __read(l), false).reverse().join('')).join('-');
                }
            }
            catch (e_4_1) { e_4 = { error: e_4_1 }; }
            finally {
                try {
                    if (liste_1_1 && !liste_1_1.done && (_c = liste_1.return)) _c.call(liste_1);
                }
                finally { if (e_4) throw e_4.error; }
            }
            if (!INTERDITS.test(texte))
                return { lettres: p, mots: liste };
        }
    }
    throw new Error('Grille impossible');
}
function lignes(g) {
    var e_5, _a;
    var s = [];
    try {
        for (var _b = __values(SENS[1]), _c = _b.next(); !_c.done; _c = _b.next()) {
            var _d = __read(_c.value, 2), dl = _d[0], dc = _d[1];
            for (var l = 0; l < TAILLE; l++)
                for (var c = 0; c < TAILLE; c++) {
                    if (l - dl >= 0 && l - dl < TAILLE && c - dc >= 0)
                        continue;
                    var t = '';
                    for (var a = l, b = c; a >= 0 && a < TAILLE && b < TAILLE; a += dl, b += dc)
                        t += g[a * TAILLE + b];
                    s.push(t, __spreadArray([], __read(t), false).reverse().join(''));
                }
        }
    }
    catch (e_5_1) { e_5 = { error: e_5_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        }
        finally { if (e_5) throw e_5.error; }
    }
    return s.join(' ');
}
/* ---------- Dames, règles françaises ---------- */
// Plateau : 100 cases. 1 pion blanc, 2 dame blanche, -1 pion noir, -2 dame noire. Les blancs montent.
var DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
var dans = function (l, c) { return l >= 0 && l < 10 && c >= 0 && c < 10; };
function plateauInitial() {
    return Array.from({ length: 100 }, function (_, i) {
        var l = Math.floor(i / 10), c = i % 10;
        return (l + c) % 2 === 0 ? 0 : l < 4 ? -1 : l > 5 ? 1 : 0;
    });
}
// Prise obligatoire, et il faut prendre le plus grand nombre de pièces.
function coups(b, camp) {
    var max = 0, prises = [];
    var simples = [];
    var _loop_2 = function (s) {
        var e_6, _a;
        var p = b[s];
        if (p * camp <= 0)
            return "continue";
        var dame = p === 2 || p === -2;
        b[s] = 0;
        (function suite(pos, chemin, pris) {
            var e_7, _a;
            var l = Math.floor(pos / 10), c = pos % 10;
            var continuePrise = false;
            try {
                for (var DIAG_2 = __values(DIAG), DIAG_2_1 = DIAG_2.next(); !DIAG_2_1.done; DIAG_2_1 = DIAG_2.next()) {
                    var _b = __read(DIAG_2_1.value, 2), dl = _b[0], dc = _b[1];
                    var a = l + dl, d = c + dc;
                    if (dame)
                        while (dans(a, d) && !b[a * 10 + d]) {
                            a += dl;
                            d += dc;
                        }
                    if (!dans(a, d))
                        continue;
                    var x = a * 10 + d;
                    if (b[x] * camp >= 0 || pris.includes(x))
                        continue;
                    a += dl;
                    d += dc;
                    while (dans(a, d) && !b[a * 10 + d]) {
                        continuePrise = true;
                        suite(a * 10 + d, __spreadArray(__spreadArray([], __read(chemin), false), [a * 10 + d], false), __spreadArray(__spreadArray([], __read(pris), false), [x], false));
                        if (!dame)
                            break;
                        a += dl;
                        d += dc;
                    }
                }
            }
            catch (e_7_1) { e_7 = { error: e_7_1 }; }
            finally {
                try {
                    if (DIAG_2_1 && !DIAG_2_1.done && (_a = DIAG_2.return)) _a.call(DIAG_2);
                }
                finally { if (e_7) throw e_7.error; }
            }
            if (!continuePrise && pris.length && pris.length >= max) {
                if (pris.length > max) {
                    max = pris.length;
                    prises = [];
                }
                prises.push({ chemin: chemin, pris: pris });
            }
        })(s, [s], []);
        b[s] = p;
        if (max)
            return "continue";
        var l = Math.floor(s / 10), c = s % 10;
        try {
            for (var DIAG_1 = (e_6 = void 0, __values(DIAG)), DIAG_1_1 = DIAG_1.next(); !DIAG_1_1.done; DIAG_1_1 = DIAG_1.next()) {
                var _b = __read(DIAG_1_1.value, 2), dl = _b[0], dc = _b[1];
                if (!dame && dl !== -camp)
                    continue;
                var a = l + dl, d = c + dc;
                while (dans(a, d) && !b[a * 10 + d]) {
                    simples.push({ chemin: [s, a * 10 + d], pris: [] });
                    if (!dame)
                        break;
                    a += dl;
                    d += dc;
                }
            }
        }
        catch (e_6_1) { e_6 = { error: e_6_1 }; }
        finally {
            try {
                if (DIAG_1_1 && !DIAG_1_1.done && (_a = DIAG_1.return)) _a.call(DIAG_1);
            }
            finally { if (e_6) throw e_6.error; }
        }
    };
    for (var s = 0; s < 100; s++) {
        _loop_2(s);
    }
    return max ? prises : simples;
}
function jouer(b, m) {
    var e_8, _a;
    var n = b.slice(), de = m.chemin[0], a = m.chemin[m.chemin.length - 1];
    var p = n[de];
    n[de] = 0;
    try {
        for (var _b = __values(m.pris), _c = _b.next(); !_c.done; _c = _b.next()) {
            var x = _c.value;
            n[x] = 0;
        }
    }
    catch (e_8_1) { e_8 = { error: e_8_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        }
        finally { if (e_8) throw e_8.error; }
    }
    var l = Math.floor(a / 10);
    n[a] = p === 1 && l === 0 ? 2 : p === -1 && l === 9 ? -2 : p;
    return n;
}
function valeur(b, camp) {
    var v = 0;
    for (var i = 0; i < 100; i++) {
        var p = b[i];
        if (!p)
            continue;
        var l = Math.floor(i / 10), c = i % 10, centre = c > 1 && c < 8 ? 3 : 0;
        if (p === 1)
            v += 100 + (9 - l) * 2 + centre + (l === 9 ? 5 : 0);
        else if (p === -1)
            v -= 100 + l * 2 + centre + (l === 0 ? 5 : 0);
        else
            v += p > 0 ? 320 : -320;
    }
    return v * camp;
}
function choisirCoup(b, camp, niveau) {
    var e_9, _a, e_10, _b;
    var tous = coups(b, camp);
    if (tous.length < 2)
        return tous[0];
    var limite = Date.now() + 700, TROP = {};
    function cherche(b, camp, prof, alpha, beta, ply) {
        var e_11, _a;
        if (Date.now() > limite)
            throw TROP;
        var ms = coups(b, camp);
        if (!ms.length)
            return -10000 + ply;
        if (prof <= 0 && !ms[0].pris.length)
            return valeur(b, camp);
        try {
            for (var ms_1 = __values(ms), ms_1_1 = ms_1.next(); !ms_1_1.done; ms_1_1 = ms_1.next()) {
                var m = ms_1_1.value;
                var v = -cherche(jouer(b, m), -camp, prof - 1, -beta, -alpha, ply + 1);
                if (v > alpha)
                    alpha = v;
                if (alpha >= beta)
                    break;
            }
        }
        catch (e_11_1) { e_11 = { error: e_11_1 }; }
        finally {
            try {
                if (ms_1_1 && !ms_1_1.done && (_a = ms_1.return)) _a.call(ms_1);
            }
            finally { if (e_11) throw e_11.error; }
        }
        return alpha;
    }
    var bruit = [90, 12, 2][niveau], profMax = [1, 2, 30][niveau];
    var notes = tous.map(function (m) { return ({ m: m, v: 0 }); });
    try {
        for (var p = 1; p <= profMax; p++) {
            var n = [];
            try {
                for (var notes_1 = (e_9 = void 0, __values(notes)), notes_1_1 = notes_1.next(); !notes_1_1.done; notes_1_1 = notes_1.next()) {
                    var m = notes_1_1.value.m;
                    n.push({ m: m, v: -cherche(jouer(b, m), -camp, p - 1, -99999, 99999, 1) });
                }
            }
            catch (e_9_1) { e_9 = { error: e_9_1 }; }
            finally {
                try {
                    if (notes_1_1 && !notes_1_1.done && (_a = notes_1.return)) _a.call(notes_1);
                }
                finally { if (e_9) throw e_9.error; }
            }
            notes = n.sort(function (x, y) { return y.v - x.v; });
        }
    }
    catch (e) {
        if (e !== TROP)
            throw e;
    }
    try {
        for (var notes_2 = __values(notes), notes_2_1 = notes_2.next(); !notes_2_1.done; notes_2_1 = notes_2.next()) {
            var n = notes_2_1.value;
            n.v += Math.random() * bruit;
        }
    }
    catch (e_10_1) { e_10 = { error: e_10_1 }; }
    finally {
        try {
            if (notes_2_1 && !notes_2_1.done && (_b = notes_2.return)) _b.call(notes_2);
        }
        finally { if (e_10) throw e_10.error; }
    }
    return notes.sort(function (x, y) { return y.v - x.v; })[0].m;
}
{
    var $_1 = function (id) { return document.getElementById(id); };
    var CLE_1 = 'jeux-mamie';
    var THEMES_1 = [].concat.apply([], __spreadArray([], __read(Object.keys(BANQUE).map(function (f) { return Object.keys(BANQUE[f]).map(function (nom) { return ({ f: f, nom: nom, mots: BANQUE[f][nom].split(', ') }); }); })), false));
    var memo_1 = { niveau: 0, finies: {}, rang: {}, trouves: null, dames: null };
    var garder_1 = function () { try {
        localStorage.setItem(CLE_1, JSON.stringify(memo_1));
    }
    catch (e) { } };
    /* ---------- Navigation ---------- */
    var VUES_1 = { accueil: 'accueil', themes: 'themes', grille: 'grilleVue', dames: 'dames', fleches: 'flechesListe', fleche: 'flecheVue' };
    function montrer() {
        var v = location.hash.slice(1);
        if (!VUES_1[v] || (v === 'grille' && !memo_1.trouves) || (v === 'fleche' && !memo_1.fl))
            v = 'accueil';
        for (var k in VUES_1)
            $_1(VUES_1[k]).hidden = k !== v;
        $_1('bravo').hidden = $_1('dRegles').hidden = true;
        scrollTo(0, 0);
        if (v === 'themes')
            dessinerThemes();
        if (v === 'grille')
            ouvrirGrille();
        if (v === 'fleches')
            listeFleches();
        if (v === 'fleche')
            ouvrirFleche();
        if (v === 'dames')
            entrerDames();
        else
            jeton_1++;
        tailler();
    }
    // Donne au plateau la plus grande taille possible sans avoir à faire défiler la page.
    function tailler() {
        var e_12, _a;
        var L = document.documentElement.clientWidth, H = window.innerHeight;
        if (!$_1('flecheVue').hidden)
            taillerFleche(L, H);
        try {
            for (var _b = __values(['grilleVue', 'dames']), _c = _b.next(); !_c.done; _c = _b.next()) {
                var id = _c.value;
                var v = $_1(id);
                if (v.hidden)
                    continue;
                var large = L >= 820 && L > H, tete = v.querySelector('header').offsetHeight;
                v.className = large ? 'jeu large' : 'jeu';
                var place = large ? Math.min(L * .57, H - tete - 30) : Math.min(700, L - 24, Math.max(290, H - tete - v.querySelector('aside').offsetHeight - 46));
                var cote = Math.floor(place / 10) * 10;
                v.querySelector('.cadre').style.width = cote + 'px';
                if (id === 'dames')
                    $_1('damier').style.height = cote - 20 + 'px';
                else {
                    $_1('grille').style.height = cote + 'px';
                    $_1('cases').style.fontSize = cote * .068 + 'px';
                    $_1('cases').style.lineHeight = (cote - 8) / 10 + 'px';
                }
            }
        }
        catch (e_12_1) { e_12 = { error: e_12_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_12) throw e_12.error; }
        }
    }
    var aller_1 = function (v) { if (location.hash === '#' + v)
        montrer();
    else
        location.hash = v; };
    var _loop_1 = function (b) {
        b.onclick = function () { return aller_1(b.dataset.va); };
    };
    try {
        for (var _b = __values(document.querySelectorAll('[data-va]')), _c = _b.next(); !_c.done; _c = _b.next()) {
            var b = _c.value;
            _loop_1(b);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        }
        finally { if (e_1) throw e_1.error; }
    }
    $_1('versMots').onclick = function () { return aller_1('themes'); };
    $_1('versFleches').onclick = function () { return aller_1('fleches'); };
    $_1('versDames').onclick = function () { return aller_1('dames'); };
    function boite(titre, texte, oui, faire, non, sinon) {
        $_1('bravoTitre').textContent = titre;
        $_1('bravoTexte').textContent = texte;
        $_1('bravoOui').textContent = oui;
        $_1('bravoNon').textContent = non;
        $_1('bravoOui').onclick = function () { $_1('bravo').hidden = true; faire(); };
        $_1('bravoNon').onclick = function () { $_1('bravo').hidden = true; if (sinon)
            sinon(); };
        $_1('bravo').hidden = false;
    }
    /* ---------- Dessins de l'accueil ---------- */
    var LETTRES = ['ROSES', 'AMIES', 'NEIGE', 'TARTE', 'BIJOU'];
    $_1('carnet').innerHTML = '<path d="M88 53H286" stroke="#ffc2cb" stroke-width="38" stroke-linecap="round"/><path d="M88 197H286" stroke="#a9dcf5" stroke-width="38" stroke-linecap="round"/>' +
        LETTRES.map(function (m, l) { return __spreadArray([], __read(m), false).map(function (x, c) { return "<text x=\"".concat(88 + c * 49.5, "\" y=\"").concat(66 + l * 48, "\">").concat(x, "</text>"); }).join(''); }).join('');
    var mini = '';
    for (var l = 0; l < 5; l++)
        for (var c = 0; c < 5; c++) {
            var x = 70 + c * 52, y = 18 + l * 52, s = (l + c) % 2;
            mini += "<rect x=\"".concat(x, "\" y=\"").concat(y, "\" width=\"52\" height=\"52\" fill=\"").concat(s ? '#a8683a' : '#f6e2b8', "\"/>");
            if (s && l !== 2) {
                var _d = __read(l < 2 ? ['#000', '#2c2729', '#6a6063'] : ['#a99a78', '#fffdf6', '#d9cdb2'], 3), a = _d[0], b = _d[1], d = _d[2];
                mini += "<circle cx=\"".concat(x + 26, "\" cy=\"").concat(y + 30, "\" r=\"20\" fill=\"").concat(a, "\"/><circle cx=\"").concat(x + 26, "\" cy=\"").concat(y + 25, "\" r=\"20\" fill=\"").concat(b, "\"/><circle cx=\"").concat(x + 26, "\" cy=\"").concat(y + 25, "\" r=\"12\" fill=\"none\" stroke=\"").concat(d, "\" stroke-width=\"3\"/>");
            }
        }
    $_1('miniDamier').innerHTML = mini;
    var FX = function (c, l) { return "x=\"".concat(50 + c * 75, "\" y=\"").concat(20 + l * 65, "\""); };
    var mf_1 = '';
    for (var l = 0; l < 4; l++)
        for (var c = 0; c < 4; c++)
            mf_1 += "<rect ".concat(FX(c, l), " width=\"75\" height=\"65\" fill=\"").concat(['00', '02', '20', '22'].indexOf('' + l + c) >= 0 ? '#ffe169' : '#fff', "\" stroke=\"#1b1718\" stroke-width=\"3\"/>");
    [['A', 1, 0], ['T', 3, 0], ['M', 0, 1], ['I', 1, 1], ['E', 2, 1], ['L', 3, 1], ['L', 1, 2], ['E', 3, 2], ['R', 0, 3], ['E', 1, 3], ['V', 2, 3], ['E', 3, 3]].forEach(function (x) { mf_1 += "<text x=\"".concat(90 + x[1] * 75, "\" y=\"").concat(67 + x[2] * 65, "\">").concat(x[0], "</text>"); });
    [[0, 0], [2, 0], [0, 2], [2, 2]].forEach(function (x) { var a = 50 + x[0] * 75, b = 20 + x[1] * 65; mf_1 += "<path d=\"M".concat(a + 12, " ").concat(b + 20, "h46M").concat(a + 12, " ").concat(b + 32, "h34\" stroke=\"#7a6a3a\" stroke-width=\"5\"/><path d=\"M").concat(a + 75, " ").concat(b + 22, "l13 9-13 9zM").concat(a + 28, " ").concat(b + 65, "l9 13 9-13z\" fill=\"#b3122b\"/>"); });
    $_1('miniFleches').innerHTML = mf_1;
    /* ---------- Choix du thème ---------- */
    var EXPLIQUE_1 = ['Les mots se lisent vers la droite ou vers le bas.', 'Il y a aussi des mots en diagonale.', 'Les mots vont dans tous les sens, même à l\'envers.'];
    function dessinerThemes() {
        var e_13, _a;
        try {
            for (var _b = __values($_1('nivMots').children), _c = _b.next(); !_c.done; _c = _b.next()) {
                var b = _c.value;
                b.setAttribute('aria-pressed', +b.dataset.n === memo_1.niveau);
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_13) throw e_13.error; }
        }
        $_1('explique').textContent = EXPLIQUE_1[memo_1.niveau];
        $_1('familles').innerHTML = Object.keys(BANQUE).map(function (f) { return "<h3>".concat(f, "</h3><div class=\"liste\">") + THEMES_1.map(function (t, i) {
            var n = memo_1.finies[i] | 0;
            return t.f !== f ? '' : "<button data-t=\"".concat(i, "\">").concat(t.nom).concat(n ? "<small>".concat(n, " grille").concat(n > 1 ? 's' : '', " termin\u00E9e").concat(n > 1 ? 's' : '', "</small>") : '', "</button>");
        }).join('') + '</div>'; }).join('');
    }
    $_1('nivMots').onclick = function (e) { var b = e.target.closest('button'); if (b) {
        memo_1.niveau = +b.dataset.n;
        garder_1();
        dessinerThemes();
    } };
    $_1('familles').onclick = function (e) { var b = e.target.closest('button'); if (b)
        commencer(+b.dataset.t); };
    $_1('hasard').onclick = function () { return commencer(Math.floor(Math.random() * THEMES_1.length)); };
    /* ---------- Mots mêlés ---------- */
    var TEINTES_1 = ['#ffc2cb', '#a9dcf5', '#c3e8a4', '#ffd98a', '#d9c4f5', '#ffc49b', '#a5e6d8', '#e6dc8b'];
    var grille_1, ancre_1 = null, depart_1 = null, bout_1 = null, minuterie_1;
    function commencer(t) {
        var g = memo_1.trouves;
        if (!g || g.t !== t || g.niveau !== memo_1.niveau || g.mots.length >= MOTS_PAR_GRILLE)
            nouvelleGrille(t);
        aller_1('grille');
    }
    function nouvelleGrille(t) {
        var n = memo_1.rang[t] | 0;
        memo_1.rang[t] = n + 1;
        memo_1.trouves = { t: t, n: n, niveau: memo_1.niveau, mots: [] };
        garder_1();
    }
    function ouvrirGrille() {
        var g = memo_1.trouves;
        grille_1 = creerGrille(THEMES_1[g.t].mots, g.t, g.n, g.niveau);
        ancre_1 = depart_1 = null;
        clearTimeout(minuterie_1);
        $_1('titreGrille').textContent = THEMES_1[g.t].nom;
        $_1('cases').innerHTML = grille_1.lettres.map(function (l, i) { return "<span style=\"left:".concat(i % 10 * 10, "%;top:").concat(Math.floor(i / 10) * 10, "%\">").concat(l, "</span>"); }).join('');
        dessinerGrille();
        consigne_1();
    }
    var consigne_1 = function () { return $_1('msgMots').textContent = ancre_1 !== null ? 'Touchez la dernière lettre' : 'Touchez la première lettre'; };
    function dire(t) { $_1('msgMots').textContent = t; clearTimeout(minuterie_1); minuterie_1 = setTimeout(consigne_1, 3000); }
    var trait_1 = function (a, b, k) { return "<line x1=\"".concat(a % 10 + .5, "\" y1=\"").concat(Math.floor(a / 10) + .5, "\" x2=\"").concat(b % 10 + .501, "\" y2=\"").concat(Math.floor(b / 10) + .5, "\" stroke=\"").concat(k, "\"/>"); };
    function dessinerGrille() {
        var f = memo_1.trouves.mots;
        var s = f.map(function (x, i) { return trait_1(x.a, x.b, TEINTES_1[i % 8]); }).join('');
        if (depart_1 !== null && bout_1 !== null)
            s += trait_1(depart_1, bout_1, '#ffe169');
        else if (ancre_1 !== null)
            s += trait_1(ancre_1, ancre_1, '#ffe169');
        $_1('traits').innerHTML = s;
        $_1('mots').innerHTML = grille_1.mots.map(function (m) { return "<li class=\"".concat(f.some(function (x) { return x.l === m.l; }) ? 'ok' : '', "\">").concat(m.nom, "</li>"); }).join('');
    }
    function caseSous(e) {
        var r = $_1('cases').getBoundingClientRect(), b = function (v) { return Math.max(0, Math.min(9, Math.floor(v * 10))); };
        return b((e.clientY - r.top) / r.height) * 10 + b((e.clientX - r.left) / r.width);
    }
    function aligner(a, b) {
        var la = Math.floor(a / 10), ca = a % 10, dl = Math.floor(b / 10) - la, dc = b % 10 - ca;
        var o = Math.round(Math.atan2(dl, dc) / (Math.PI / 4)) * Math.PI / 4;
        var sl = Math.round(Math.sin(o)), sc = Math.round(Math.cos(o));
        var n = Math.max(Math.abs(dl), Math.abs(dc));
        while (n && !dans(la + sl * n, ca + sc * n))
            n--;
        return (la + sl * n) * 10 + ca + sc * n;
    }
    function lire(a, b) {
        var dl = Math.floor(b / 10) - Math.floor(a / 10), dc = b % 10 - a % 10, n = Math.max(Math.abs(dl), Math.abs(dc));
        var t = '';
        for (var i = 0; i <= n; i++)
            t += grille_1.lettres[a + (n ? (dl * 10 + dc) / n * i : 0)];
        return t;
    }
    function essayer(a, b) {
        var t = lire(a, b), envers = __spreadArray([], __read(t), false).reverse().join(''), f = memo_1.trouves.mots;
        var m = grille_1.mots.find(function (m) { return m.l === t || m.l === envers; });
        if (!m)
            return dire('Ce mot n\'est pas dans la liste');
        if (f.some(function (x) { return x.l === m.l; }))
            return dire('Vous l\'avez déjà trouvé');
        f.push({ l: m.l, a: a, b: b });
        dire('Bravo ! ' + m.nom);
        if (f.length === grille_1.mots.length) {
            var i_1 = memo_1.trouves.t;
            memo_1.finies[i_1] = (memo_1.finies[i_1] | 0) + 1;
            setTimeout(function () { if (!$_1('grilleVue').hidden)
                boite('Bravo !', 'Vous avez trouvé tous les mots.', 'Une autre grille', function () { nouvelleGrille(i_1); ouvrirGrille(); }, 'Changer de thème', function () { return aller_1('themes'); }); }, 900);
        }
        garder_1();
    }
    var G_1 = $_1('grille');
    function poser(e) { depart_1 = caseSous(e); bout_1 = null; }
    function bouger(e) {
        if (depart_1 === null)
            return;
        var b = aligner(depart_1, caseSous(e));
        if (b !== depart_1 || bout_1 !== null) {
            bout_1 = b;
            dessinerGrille();
        }
    }
    function lever() {
        if (depart_1 === null)
            return;
        var a = depart_1, b = bout_1;
        depart_1 = bout_1 = null;
        clearTimeout(minuterie_1);
        if (b !== null && lire(a, b).length > 2) {
            ancre_1 = null;
            essayer(a, b);
        } // glissé du doigt
        else if (ancre_1 === null) {
            ancre_1 = a;
            consigne_1();
        }
        else if (ancre_1 === a) {
            ancre_1 = null;
            consigne_1();
        }
        else if (aligner(ancre_1, a) !== a) {
            ancre_1 = a;
            consigne_1();
        }
        else {
            var p = ancre_1;
            ancre_1 = null;
            essayer(p, a);
        }
        dessinerGrille();
    }
    function lacher() { depart_1 = bout_1 = null; dessinerGrille(); }
    if (window.PointerEvent) {
        G_1.onpointerdown = function (e) { if (!e.isPrimary)
            return; poser(e); try {
            G_1.setPointerCapture(e.pointerId);
        }
        catch (x) { } };
        G_1.onpointermove = function (e) { if (e.isPrimary)
            bouger(e); };
        G_1.onpointerup = function (e) { if (e.isPrimary)
            lever(); };
        G_1.onpointercancel = lacher;
    }
    else { // iPad avant iOS 13
        var doigt = function (f) { return function (e) { e.preventDefault(); f(e.changedTouches[0]); }; };
        G_1.addEventListener('touchstart', doigt(function (t) { if (depart_1 === null)
            poser(t); }), { passive: false });
        G_1.addEventListener('touchmove', doigt(bouger), { passive: false });
        G_1.addEventListener('touchend', doigt(lever), { passive: false });
        G_1.addEventListener('touchcancel', lacher);
    }
    $_1('indice').onclick = function () {
        var e_14, _a;
        var m = grille_1.mots.find(function (m) { return !memo_1.trouves.mots.some(function (x) { return x.l === m.l; }); });
        if (!m)
            return;
        try {
            for (var _b = __values($_1('cases').querySelectorAll('.indice')), _c = _b.next(); !_c.done; _c = _b.next()) {
                var x = _c.value;
                x.classList.remove('indice');
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_14) throw e_14.error; }
        }
        var c = $_1('cases').children[m.debut];
        c.classList.add('indice');
        setTimeout(function () { return c.classList.remove('indice'); }, 4000);
        dire('« ' + m.nom + ' » commence ici');
    };
    $_1('autre').onclick = function () { nouvelleGrille(memo_1.trouves.t); ouvrirGrille(); };
    /* ---------- Jeu de dames ---------- */
    var D_1, choix_1 = null, etape_1 = 0, possibles_1 = [], jeton_1 = 0, occupe_1 = false;
    var COURONNE_1 = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 7l5 4 5-8 5 8 5-4-2 11H4zM4 20h16v2H4z"/></svg>';
    var neuve_1 = function () { return ({ b: plateauInitial(), camp: 1, passe: [], niveau: D_1 ? D_1.niveau : 0, adeux: !!D_1 && D_1.adeux, calme: 0, vues: {}, trace: [], fin: '' }); };
    var sauver_1 = function () { memo_1.dames = D_1; garder_1(); };
    function entrerDames() {
        D_1 = memo_1.dames || neuve_1();
        jeton_1++;
        tour();
    }
    function tour() {
        occupe_1 = false;
        choix_1 = null;
        etape_1 = 0;
        possibles_1 = D_1.fin ? [] : coups(D_1.b, D_1.camp);
        if (!D_1.fin && !possibles_1.length) {
            D_1.fin = D_1.adeux ? (D_1.camp === 1 ? 'Les noirs ont gagné !' : 'Les blancs ont gagné !') : D_1.camp === 1 ? 'L\'ordinateur a gagné' : 'Vous avez gagné !';
            finir();
        }
        else if (!D_1.fin && (D_1.calme >= 50 || D_1.vues[D_1.b.join() + D_1.camp] >= 3)) {
            D_1.fin = 'Partie nulle';
            possibles_1 = [];
            finir();
        }
        sauver_1();
        dessinerDames();
        if (!D_1.fin && !D_1.adeux && D_1.camp === -1) {
            occupe_1 = true;
            dessinerDames();
            var j_1 = jeton_1;
            setTimeout(function () { if (j_1 === jeton_1)
                appliquer(choisirCoup(D_1.b, -1, D_1.niveau)); }, 700);
        }
    }
    function finir() {
        var j = jeton_1;
        setTimeout(function () { if (j === jeton_1)
            boite(D_1.fin, D_1.fin === 'Vous avez gagné !' ? 'Bravo, belle partie !' : D_1.fin === 'Partie nulle' ? 'Personne n\'a gagné cette fois.' : 'Merci pour cette partie.', 'Rejouer', recommencer, 'Voir le damier'); }, 700);
    }
    function recommencer() { jeton_1++; D_1 = neuve_1(); tour(); }
    function textes() {
        if (D_1.fin)
            return D_1.fin;
        if (occupe_1)
            return D_1.adeux ? '...' : D_1.camp === -1 ? 'L\'ordinateur joue...' : '...';
        if (choix_1 !== null)
            return etape_1 ? 'Continuez la prise' : 'Touchez un rond jaune';
        var qui = D_1.adeux ? (D_1.camp === 1 ? 'Aux blancs' : 'Aux noirs') : 'À vous';
        return possibles_1[0].pris.length ? qui + ' : il faut prendre !' : qui + ' de jouer';
    }
    var NOMS_1 = { 1: 'pion blanc', 2: 'dame blanche', '-1': 'pion noir', '-2': 'dame noire' };
    function dessinerDames(b, pris) {
        var e_15, _a;
        if (b === void 0) { b = D_1.b; }
        if (pris === void 0) { pris = []; }
        var libre = !occupe_1 && !D_1.fin;
        var actifs = libre ? possibles_1.filter(function (m) { return choix_1 === null || choix_1.indexOf(m) >= 0; }) : [];
        var buts = choix_1 ? new Set(actifs.map(function (m) { return m.chemin[etape_1 + 1]; })) : new Set();
        var peut = new Set(libre && !etape_1 ? possibles_1.map(function (m) { return m.chemin[0]; }) : []);
        var ici = choix_1 ? choix_1[0].chemin[etape_1] : -1;
        var focus = document.activeElement && document.activeElement.getAttribute('data-c');
        $_1('damier').innerHTML = b.map(function (p, i) {
            if ((Math.floor(i / 10) + i) % 2 === 0)
                return '';
            var k = [D_1.trace.includes(i) && 'trace', buts.has(i) && 'but', peut.has(i) && 'peut', i === ici && 'choisi', pris.includes(i) && 'pris'].filter(Boolean).join(' ');
            return "<button data-c=\"".concat(i, "\" style=\"left:").concat(i % 10 * 10, "%;top:").concat(Math.floor(i / 10) * 10, "%\" class=\"").concat(k, "\" aria-label=\"ligne ").concat(Math.floor(i / 10) + 1, ", colonne ").concat(i % 10 + 1, ", ").concat(NOMS_1[p] || 'vide').concat(buts.has(i) ? ', case possible' : '', "\">").concat(p ? "<span class=\"pion ".concat(p > 0 ? 'b' : 'n', "\">").concat(p === 2 || p === -2 ? COURONNE_1 : '', "</span>") : '', "</button>");
        }).join('');
        if (focus)
            $_1('damier').querySelector("[data-c=\"".concat(focus, "\"]")).focus({ preventScroll: true });
        $_1('nbB').textContent = b.filter(function (p) { return p > 0; }).length;
        $_1('nbN').textContent = b.filter(function (p) { return p < 0; }).length;
        $_1('msgDames').textContent = textes();
        try {
            for (var _b = __values($_1('nivDames').children), _c = _b.next(); !_c.done; _c = _b.next()) {
                var x = _c.value;
                x.setAttribute('aria-pressed', +x.dataset.n === D_1.niveau);
            }
        }
        catch (e_15_1) { e_15 = { error: e_15_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_15) throw e_15.error; }
        }
        $_1('nivDames').hidden = D_1.adeux;
        $_1('adeux').textContent = D_1.adeux ? 'Contre l\'ordinateur' : 'Jouer à deux';
        $_1('annuler').disabled = !D_1.passe.length || (occupe_1 && D_1.camp === 1);
    }
    var attendre_1 = function (ms) { return new Promise(function (r) { return setTimeout(r, ms); }); };
    // Montre le déplacement case par case, puis enregistre le coup. "de" : étapes déjà montrées.
    function appliquer(m_1) {
        return __awaiter(this, arguments, void 0, function (m, de) {
            var j, pion, cle;
            if (de === void 0) { de = 0; }
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        j = jeton_1;
                        occupe_1 = true;
                        choix_1 = null;
                        return [4 /*yield*/, glisser(m, de, m.chemin.length - 1, j)];
                    case 1:
                        if (!(_a.sent()))
                            return [2 /*return*/];
                        D_1.passe.push({ b: D_1.b, camp: D_1.camp, calme: D_1.calme, trace: D_1.trace });
                        if (D_1.passe.length > 60)
                            D_1.passe.shift();
                        pion = Math.abs(D_1.b[m.chemin[0]]) === 1;
                        D_1.b = jouer(D_1.b, m);
                        D_1.trace = [m.chemin[0], m.chemin[m.chemin.length - 1]];
                        D_1.camp = -D_1.camp;
                        if (pion || m.pris.length) {
                            D_1.calme = 0;
                            D_1.vues = {};
                        }
                        else
                            D_1.calme++;
                        cle = D_1.b.join() + D_1.camp;
                        D_1.vues[cle] = (D_1.vues[cle] | 0) + 1;
                        tour();
                        return [2 /*return*/];
                }
            });
        });
    }
    function pose(m, k) { var b = D_1.b.slice(); b[m.chemin[k]] = b[m.chemin[0]]; if (k)
        b[m.chemin[0]] = m.chemin[k] === m.chemin[0] ? b[m.chemin[0]] : 0; return b; }
    function glisser(m, de, a, j) {
        return __awaiter(this, void 0, void 0, function () {
            var k, x, y, bouton, el, c;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        k = de;
                        _a.label = 1;
                    case 1:
                        if (!(k < a)) return [3 /*break*/, 4];
                        dessinerDames(pose(m, k), m.pris.slice(0, k));
                        x = m.chemin[k], y = m.chemin[k + 1], bouton = $_1('damier').querySelector("[data-c=\"".concat(x, "\"]")), el = bouton.firstElementChild, c = $_1('damier').clientWidth / 10;
                        bouton.style.zIndex = 5;
                        el.getBoundingClientRect();
                        el.style.transform = "translate(".concat((y % 10 - x % 10) * c, "px,").concat((Math.floor(y / 10) - Math.floor(x / 10)) * c, "px)");
                        return [4 /*yield*/, attendre_1(560)];
                    case 2:
                        _a.sent();
                        if (j !== jeton_1)
                            return [2 /*return*/, false];
                        _a.label = 3;
                    case 3:
                        k++;
                        return [3 /*break*/, 1];
                    case 4: return [2 /*return*/, true];
                }
            });
        });
    }
    $_1('damier').onclick = function (e) { return __awaiter(_this, void 0, void 0, function () {
        var el, c, suite, m, j, miens;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    el = e.target.closest('button');
                    if (!el || occupe_1 || D_1.fin)
                        return [2 /*return*/];
                    c = +el.dataset.c;
                    if (!choix_1) return [3 /*break*/, 2];
                    suite = choix_1.filter(function (m) { return m.chemin[etape_1 + 1] === c; });
                    if (!suite.length) return [3 /*break*/, 2];
                    m = suite[0];
                    if (suite.length === 1 || m.chemin.length === etape_1 + 2)
                        return [2 /*return*/, appliquer(m, etape_1)];
                    j = jeton_1;
                    occupe_1 = true;
                    return [4 /*yield*/, glisser(m, etape_1, etape_1 + 1, j)];
                case 1:
                    if (!(_a.sent()))
                        return [2 /*return*/];
                    occupe_1 = false;
                    etape_1++;
                    choix_1 = suite;
                    return [2 /*return*/, dessinerDames(pose(m, etape_1), m.pris.slice(0, etape_1))];
                case 2:
                    if (etape_1)
                        return [2 /*return*/];
                    miens = possibles_1.filter(function (m) { return m.chemin[0] === c; });
                    choix_1 = miens.length && !(choix_1 && choix_1[0].chemin[0] === c) ? miens : null;
                    dessinerDames();
                    if (!miens.length && D_1.b[c] * D_1.camp > 0)
                        $_1('msgDames').textContent = possibles_1[0].pris.length ? 'Il faut prendre avec un pion entouré de jaune' : 'Ce pion est bloqué';
                    return [2 /*return*/];
            }
        });
    }); };
    $_1('annuler').onclick = function () {
        if (!D_1.passe.length)
            return;
        jeton_1++;
        var p;
        do
            p = D_1.passe.pop();
        while (!D_1.adeux && p.camp === -1 && D_1.passe.length);
        Object.assign(D_1, p, { fin: '', vues: {} });
        tour();
    };
    $_1('nivDames').onclick = function (e) {
        var e_16, _a;
        var b = e.target.closest('button');
        if (b) {
            D_1.niveau = +b.dataset.n;
            sauver_1();
            try {
                for (var _b = __values($_1('nivDames').children), _c = _b.next(); !_c.done; _c = _b.next()) {
                    var x = _c.value;
                    x.setAttribute('aria-pressed', x === b);
                }
            }
            catch (e_16_1) { e_16 = { error: e_16_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_16) throw e_16.error; }
            }
        }
    };
    $_1('adeux').onclick = function () { jeton_1++; D_1.adeux = !D_1.adeux; tour(); tailler(); };
    $_1('nouvelle').onclick = function () { if (!D_1.passe.length || D_1.fin)
        recommencer();
    else
        boite('Recommencer ?', 'La partie en cours sera effacée.', 'Oui, recommencer', recommencer, 'Non, continuer'); };
    $_1('regles').onclick = function () { return $_1('dRegles').hidden = false; };
    $_1('fermeRegles').onclick = function () { return $_1('dRegles').hidden = true; };
    /* ---------- Mots fléchés ---------- */
    // Une grille = 8 colonnes x 7 lignes. Chaque entrée : case de la définition | sens | MOT | définition.
    // Sens : h à droite, v en bas, H en dessous puis vers la droite, V à droite puis vers le bas.
    var LF_1 = 8, HF_1 = 7, GF_1 = GRILLES.map(function (g) { return g.map(function (e) {
        var _a = __read(e.split('|'), 4), c = _a[0], t = _a[1], mot = _a[2], def = _a[3], a = +c, sort = t === 'h' || t === 'V', pas = t === 'h' || t === 'H' ? 1 : LF_1;
        var debut = sort ? a + 1 : a + LF_1;
        return { c: a, sort: sort, coude: t === 'H' || t === 'V', pas: pas, mot: mot, def: def, cases: __spreadArray([], __read(mot), false).map(function (x, i) { return debut + i * pas; }) };
    }); });
    var nf_1 = 0, F_1, actif_1 = 0, curseur_1 = 0, fautes_1 = [], avis_1 = '', minF_1;
    var lettresF_1 = function () { var f = memo_1.fl; if (!f.g[nf_1])
        f.g[nf_1] = Array(LF_1 * HF_1 + 1).join(' '); return f.g[nf_1]; };
    function ecrire(i, l) { var s = lettresF_1(); memo_1.fl.g[nf_1] = s.slice(0, i) + l + s.slice(i + 1); fautes_1 = fautes_1.filter(function (x) { return x !== i; }); }
    function preparerF() { if (!memo_1.fl)
        memo_1.fl = { n: 0, g: {}, ok: {} }; }
    function listeFleches() {
        preparerF();
        var f = memo_1.fl;
        $_1('reprendre').textContent = (f.g[f.n] ? 'Continuer la grille ' : 'Commencer la grille ') + (f.n + 1);
        $_1('numeros').innerHTML = GF_1.map(function (g, i) { return "<button data-g=\"".concat(i, "\" class=\"").concat(f.ok[i] ? 'fini' : f.g[i] && f.g[i].trim() ? 'encours' : '', "\" aria-label=\"Grille ").concat(i + 1).concat(f.ok[i] ? ', terminée' : '', "\">").concat(i + 1).concat(f.ok[i] ? ' ✓' : '', "</button>"); }).join('');
    }
    function choisirGrille(n) { memo_1.fl.n = n; garder_1(); aller_1('fleche'); }
    $_1('numeros').onclick = function (e) { var b = e.target.closest('button'); if (b)
        choisirGrille(+b.dataset.g); };
    $_1('reprendre').onclick = function () { return choisirGrille(memo_1.fl.n); };
    function ouvrirFleche() {
        nf_1 = memo_1.fl.n;
        F_1 = GF_1[nf_1];
        fautes_1 = [];
        avis_1 = '';
        if (memo_1.fl.ok[nf_1]) {
            delete memo_1.fl.ok[nf_1];
            delete memo_1.fl.g[nf_1];
        } // une grille finie se rejoue à neuf
        $_1('titreFleche').textContent = 'Grille ' + (nf_1 + 1);
        var parCase = {};
        F_1.forEach(function (m, i) { return (parCase[m.c] = parCase[m.c] || []).push(i); });
        var h = '';
        for (var i = 0; i < LF_1 * HF_1; i++) {
            var pos = "left:".concat(i % LF_1 * 12.5, "%;top:").concat(Math.floor(i / LF_1) * 100 / HF_1, "%");
            var d = parCase[i];
            if (d) {
                d.sort(function (a, b) { return F_1[b].sort - F_1[a].sort; });
                h += "<div class=\"def".concat(d.length > 1 ? ' deux' : '', "\" style=\"").concat(pos, "\">") + d.map(function (k) { return "<button data-m=\"".concat(k, "\"><span lang=\"fr\">").concat(F_1[k].def, "</span></button>"); }).join('') + '</div>';
            }
            else
                h += "<button class=\"lettre\" data-i=\"".concat(i, "\" style=\"").concat(pos, "\"><b></b></button>");
        }
        $_1('tableau').innerHTML = h;
        var _loop_3 = function (c) {
            parCase[c].forEach(function (k, rang) {
                var m = F_1[k], memeCote = parCase[c].length > 1 && F_1[parCase[c][0]].sort === F_1[parCase[c][1]].sort;
                var s = document.createElement('i');
                var p = parCase[c].length > 1 && (m.sort || memeCote) ? (rang ? 75 : 25) : 50;
                s.className = m.sort ? 'gauche' : 'haut';
                s.style[m.sort ? 'top' : 'left'] = p + '%';
                s.innerHTML = '<svg viewBox="0 0 20 20"><path d="' + (m.coude ? (m.sort ? 'M0 6H10V11' : 'M6 0V10H11') : (m.sort ? 'M0 10H9' : 'M10 0V9')) + '" fill="none" stroke="currentColor" stroke-width="3"/><path d="' +
                    (m.coude ? (m.sort ? 'M4 10H16L10 19Z' : 'M10 4V16L19 10Z') : (m.sort ? 'M8 4V16L18 10Z' : 'M4 8H16L10 18Z')) + '" fill="currentColor"/></svg>';
                $_1('tableau').querySelector("[data-i=\"".concat(m.cases[0], "\"]")).appendChild(s);
            });
        };
        // Petites flèches, dessinées à l'entrée de chaque mot
        for (var c in parCase) {
            _loop_3(c);
        }
        var libre = F_1.findIndex(function (m) { return !plein_1(m); });
        activer(libre < 0 ? 0 : libre);
    }
    var plein_1 = function (m) { return m.cases.every(function (i) { return lettresF_1()[i] !== ' '; }); };
    function activer(k, i) {
        actif_1 = k;
        avis_1 = '';
        var m = F_1[k], vide = m.cases.filter(function (x) { return lettresF_1()[x] === ' '; })[0];
        curseur_1 = i !== undefined ? i : vide !== undefined ? vide : m.cases[0];
        dessinerFleche();
    }
    function dessinerFleche() {
        var e_17, _a, e_18, _b;
        var m = F_1[actif_1], s = lettresF_1();
        try {
            for (var _c = __values($_1('tableau').querySelectorAll('.lettre')), _d = _c.next(); !_d.done; _d = _c.next()) {
                var b = _d.value;
                var i = +b.dataset.i;
                b.firstChild.textContent = s[i];
                b.className = 'lettre' + (i === curseur_1 ? ' ici' : m.cases.indexOf(i) >= 0 ? ' mot' : '') + (fautes_1.indexOf(i) >= 0 ? ' faute' : '');
                b.setAttribute('aria-label', "ligne ".concat(Math.floor(i / LF_1) + 1, ", colonne ").concat(i % LF_1 + 1, ", ").concat(s[i] === ' ' ? 'vide' : s[i]));
            }
        }
        catch (e_17_1) { e_17 = { error: e_17_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_17) throw e_17.error; }
        }
        try {
            for (var _e = __values($_1('tableau').querySelectorAll('[data-m]')), _f = _e.next(); !_f.done; _f = _e.next()) {
                var b = _f.value;
                b.className = +b.dataset.m === actif_1 ? 'actif' : '';
            }
        }
        catch (e_18_1) { e_18 = { error: e_18_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
            }
            finally { if (e_18) throw e_18.error; }
        }
        $_1('defGrande').innerHTML = avis_1 || "".concat(m.def, " <small>").concat(m.mot.length, " lettres</small>");
    }
    function annoncer(t) { avis_1 = t; dessinerFleche(); clearTimeout(minF_1); minF_1 = setTimeout(function () { avis_1 = ''; if (F_1)
        dessinerFleche(); }, 3500); }
    // Taille des cases, puis plus gros texte possible dans chaque définition
    function taillerFleche(L, H) {
        var e_19, _a;
        var v = $_1('flecheVue'), large = L >= 820 && L > H, tete = v.querySelector('header').offsetHeight;
        v.className = large ? 'jeu large' : 'jeu';
        var haut = large ? H - tete - 30 : Math.max(290, H - tete - v.querySelector('aside').offsetHeight - 44);
        var c = Math.floor(Math.min(haut / HF_1, (large ? L - 390 : L - 20) / LF_1));
        var cadre = v.querySelector('.cadre');
        cadre.style.width = c * LF_1 + 4 + 'px';
        $_1('tableau').style.height = c * HF_1 + 'px';
        $_1('tableau').style.fontSize = c * .6 + 'px';
        try {
            for (var _b = __values($_1('tableau').querySelectorAll('[data-m]')), _c = _b.next(); !_c.done; _c = _b.next()) {
                var b = _c.value;
                var t = b.firstChild;
                var p = Math.min(22, Math.round(c * .24));
                do
                    t.style.fontSize = p + 'px';
                while ((t.offsetHeight > b.clientHeight - 1 || t.scrollWidth > t.clientWidth) && --p > 8);
            }
        }
        catch (e_19_1) { e_19 = { error: e_19_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_19) throw e_19.error; }
        }
    }
    $_1('tableau').onclick = function (e) {
        var b = e.target.closest('button');
        if (!b)
            return;
        if (b.dataset.m)
            return activer(+b.dataset.m);
        var i = +b.dataset.i, mots = F_1.map(function (m, k) { return k; }).filter(function (k) { return F_1[k].cases.indexOf(i) >= 0; });
        // second appui sur la même case : on change de sens
        var k = mots.indexOf(actif_1) >= 0 ? actif_1 : mots[0];
        if (i === curseur_1 && mots.length > 1)
            k = mots[(mots.indexOf(actif_1) + 1) % mots.length];
        activer(k, i);
    };
    function avancer(d) {
        var k = actif_1;
        for (var n = 0; n < F_1.length; n++) {
            k = (k + d + F_1.length) % F_1.length;
            if (!plein_1(F_1[k]))
                return activer(k);
        }
        activer((actif_1 + d + F_1.length) % F_1.length);
    }
    $_1('defAvant').onclick = function () { return avancer(-1); };
    $_1('defApres').onclick = function () { return avancer(1); };
    function taper(l) {
        ecrire(curseur_1, l);
        avis_1 = '';
        var c = F_1[actif_1].cases, p = c.indexOf(curseur_1);
        if (p < c.length - 1)
            curseur_1 = c[p + 1];
        finFleche();
        garder_1();
        dessinerFleche();
    }
    function effacer() {
        var c = F_1[actif_1].cases, p = c.indexOf(curseur_1);
        avis_1 = '';
        if (lettresF_1()[curseur_1] === ' ' && p > 0)
            curseur_1 = c[p - 1];
        ecrire(curseur_1, ' ');
        garder_1();
        dessinerFleche();
    }
    function erreursF() {
        var s = lettresF_1(), r = [];
        F_1.forEach(function (m) { return m.cases.forEach(function (i, k) { if (s[i] !== m.mot[k] && r.indexOf(i) < 0)
            r.push(i); }); });
        return r;
    }
    function finFleche() {
        var e = erreursF();
        if (!e.length && !memo_1.fl.ok[nf_1]) {
            memo_1.fl.ok[nf_1] = 1;
            var suite = GF_1.findIndex(function (g, i) { return i > nf_1 && !memo_1.fl.ok[i]; }), n_1 = suite < 0 ? (nf_1 + 1) % GF_1.length : suite, ici_1 = nf_1;
            memo_1.fl.n = n_1;
            setTimeout(function () { if (!$_1('flecheVue').hidden && nf_1 === ici_1)
                boite('Bravo !', 'La grille est juste, sans aucune erreur.', 'Grille suivante', function () { return choisirGrille(n_1); }, 'Choisir une grille', function () { return aller_1('fleches'); }); }, 700);
        }
        else if (e.length && lettresF_1().split('').filter(function (x) { return x !== ' '; }).length === LF_1 * HF_1 - $_1('tableau').querySelectorAll('.def').length)
            annoncer('Presque ! Touchez « Vérifier » pour voir les erreurs');
    }
    $_1('verifier').onclick = function () {
        var s = lettresF_1();
        fautes_1 = erreursF().filter(function (i) { return s[i] !== ' '; });
        annoncer(fautes_1.length ? (fautes_1.length > 1 ? fautes_1.length + ' lettres à revoir, en rouge' : 'Une lettre à revoir, en rouge') : 'Tout est juste pour l\'instant');
    };
    $_1('uneLettre').onclick = function () { var m = F_1[actif_1]; taper(m.mot[m.cases.indexOf(curseur_1)]); };
    $_1('clavier').innerHTML = __spreadArray([], __read('ABCDEFGHIJKLMNOPQRSTUVWXYZ'), false).map(function (l) { return "<button data-l=\"".concat(l, "\">").concat(l, "</button>"); }).join('') + '<button data-l="" class="long">Effacer</button>';
    $_1('clavier').onclick = function (e) { var b = e.target.closest('button'); if (b)
        b.dataset.l ? taper(b.dataset.l) : effacer(); };
    document.addEventListener('keydown', function (e) {
        if ($_1('flecheVue').hidden || !$_1('bravo').hidden || e.ctrlKey || e.metaKey || e.altKey)
            return;
        if (/^[a-z]$/i.test(e.key))
            taper(e.key.toUpperCase());
        else if (e.key === 'Backspace') {
            e.preventDefault();
            effacer();
        }
    });
    /* ---------- Démarrage ---------- */
    var demarrer = function () {
        try {
            Object.assign(memo_1, JSON.parse(localStorage.getItem(CLE_1)) || {});
        }
        catch (e) { }
        addEventListener('hashchange', montrer);
        addEventListener('resize', tailler);
        addEventListener('load', tailler);
        document.addEventListener('touchstart', function () { }, false); // active l'effet d'appui sur iPad
        montrer();
        if ('serviceWorker' in navigator)
            navigator.serviceWorker.register('sw.js').catch(function () { });
    };
    demarrer();
}
