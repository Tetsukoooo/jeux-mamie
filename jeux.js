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
var e_1, _a, e_2, _b;
var _this = this;
/* ---------- Mots mêlés ---------- */
var TAILLE = 8, MOTS_PAR_GRILLE = 6; // peu de lettres, donc de très grosses lettres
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
// numero : 0, 1, 2... Presque tous les mots courts d'un thème servent avant de revenir, dans un autre mélange.
function creerGrille(mots, theme, numero, niveau) {
    var e_3, _a, e_4, _b, e_5, _c;
    var courts = mots.filter(function (m) { return lettres(m).length <= TAILLE; }), lots = Math.floor(courts.length / MOTS_PAR_GRILLE);
    var paquet = Math.floor(numero / lots), part = numero % lots;
    var rp = hasard(theme * 1000 + paquet), choisis = [];
    // Mots distribués par longueur, pour que chaque grille ait des mots courts et longs.
    var tries = melange(courts, rp).slice(0, lots * MOTS_PAR_GRILLE).sort(function (a, b) { return lettres(b).length - lettres(a).length; });
    for (var i = 0; i < tries.length; i += lots)
        choisis.push(melange(tries.slice(i, i + lots), rp)[part]);
    var r = hasard(500000 + theme * 9000 + numero * 3 + niveau);
    var liste = melange(choisis, r).map(function (m) { return ({ nom: m, l: lettres(m) }); });
    var ordre = liste.slice().sort(function (a, b) { return b.l.length - a.l.length; });
    for (var essai = 0; essai < 5000; essai++) {
        var g = Array(TAILLE * TAILLE).fill('');
        var ok = true;
        var couche = r(); // part de mots à l'horizontale, variable selon l'essai
        try {
            for (var ordre_1 = (e_3 = void 0, __values(ordre)), ordre_1_1 = ordre_1.next(); !ordre_1_1.done; ordre_1_1 = ordre_1.next()) {
                var mot = ordre_1_1.value;
                var n = mot.l.length, places = [];
                try {
                    for (var _d = (e_4 = void 0, __values(SENS[niveau])), _e = _d.next(); !_e.done; _e = _d.next()) {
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
                catch (e_4_1) { e_4 = { error: e_4_1 }; }
                finally {
                    try {
                        if (_e && !_e.done && (_b = _d.return)) _b.call(_d);
                    }
                    finally { if (e_4) throw e_4.error; }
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
        catch (e_3_1) { e_3 = { error: e_3_1 }; }
        finally {
            try {
                if (ordre_1_1 && !ordre_1_1.done && (_a = ordre_1.return)) _a.call(ordre_1);
            }
            finally { if (e_3) throw e_3.error; }
        }
        if (!ok)
            continue;
        for (var k = 0; k < 20; k++) {
            var p = g.map(function (v) { return v || 'EEEAAAIIOUSSNNRRTTLLDMCPBGFHV'[Math.floor(r() * 29)]; });
            var texte = lignes(p);
            try {
                for (var liste_1 = (e_5 = void 0, __values(liste)), liste_1_1 = liste_1.next(); !liste_1_1.done; liste_1_1 = liste_1.next()) {
                    var l = liste_1_1.value.l;
                    texte = texte.split(l).join('-').split(__spreadArray([], __read(l), false).reverse().join('')).join('-');
                }
            }
            catch (e_5_1) { e_5 = { error: e_5_1 }; }
            finally {
                try {
                    if (liste_1_1 && !liste_1_1.done && (_c = liste_1.return)) _c.call(liste_1);
                }
                finally { if (e_5) throw e_5.error; }
            }
            if (!INTERDITS.test(texte))
                return { lettres: p, mots: liste };
        }
    }
    throw new Error('Grille impossible');
}
function lignes(g) {
    var e_6, _a;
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
    catch (e_6_1) { e_6 = { error: e_6_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        }
        finally { if (e_6) throw e_6.error; }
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
    var _loop_3 = function (s) {
        var e_7, _a;
        var p = b[s];
        if (p * camp <= 0)
            return "continue";
        var dame = p === 2 || p === -2;
        b[s] = 0;
        (function suite(pos, chemin, pris) {
            var e_8, _a;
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
            catch (e_8_1) { e_8 = { error: e_8_1 }; }
            finally {
                try {
                    if (DIAG_2_1 && !DIAG_2_1.done && (_a = DIAG_2.return)) _a.call(DIAG_2);
                }
                finally { if (e_8) throw e_8.error; }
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
            for (var DIAG_1 = (e_7 = void 0, __values(DIAG)), DIAG_1_1 = DIAG_1.next(); !DIAG_1_1.done; DIAG_1_1 = DIAG_1.next()) {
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
        catch (e_7_1) { e_7 = { error: e_7_1 }; }
        finally {
            try {
                if (DIAG_1_1 && !DIAG_1_1.done && (_a = DIAG_1.return)) _a.call(DIAG_1);
            }
            finally { if (e_7) throw e_7.error; }
        }
    };
    for (var s = 0; s < 100; s++) {
        _loop_3(s);
    }
    return max ? prises : simples;
}
function jouer(b, m) {
    var e_9, _a;
    var n = b.slice(), de = m.chemin[0], a = m.chemin[m.chemin.length - 1];
    var p = n[de];
    n[de] = 0;
    try {
        for (var _b = __values(m.pris), _c = _b.next(); !_c.done; _c = _b.next()) {
            var x = _c.value;
            n[x] = 0;
        }
    }
    catch (e_9_1) { e_9 = { error: e_9_1 }; }
    finally {
        try {
            if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
        }
        finally { if (e_9) throw e_9.error; }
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
// Force de l'ordinateur. prof : coups calculés d'avance ; bruit : hésitation entre deux coups proches ;
// oubli : part des coups joués sans regarder la réponse ; aide : distraction en plus par pion d'avance.
var FORCES = [
    { prof: 1, bruit: 60, oubli: 0.75, aide: 0.2 },
    { prof: 1, bruit: 60, oubli: 0.35, aide: 0.08 },
    { prof: 2, bruit: 20, oubli: 0.12, aide: 0 }
];
function choisirCoup(b, camp, niveau) {
    var e_10, _a, e_11, _b;
    var tous = coups(b, camp);
    if (tous.length < 2)
        return tous[0];
    var f = FORCES[niveau], avance = Math.max(0, valeur(b, camp) / 100);
    if (Math.random() < Math.min(0.95, f.oubli + f.aide * avance)) {
        var vite = tous.map(function (m) { return ({ m: m, v: valeur(jouer(b, m), camp) + Math.random() * 20 }); });
        return vite.sort(function (x, y) { return y.v - x.v; })[0].m;
    }
    var limite = Date.now() + 700, TROP = {};
    function cherche(b, camp, prof, alpha, beta, ply) {
        var e_12, _a;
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
        catch (e_12_1) { e_12 = { error: e_12_1 }; }
        finally {
            try {
                if (ms_1_1 && !ms_1_1.done && (_a = ms_1.return)) _a.call(ms_1);
            }
            finally { if (e_12) throw e_12.error; }
        }
        return alpha;
    }
    var notes = tous.map(function (m) { return ({ m: m, v: 0 }); });
    try {
        for (var p = 1; p <= f.prof; p++) {
            var n = [];
            try {
                for (var notes_1 = (e_10 = void 0, __values(notes)), notes_1_1 = notes_1.next(); !notes_1_1.done; notes_1_1 = notes_1.next()) {
                    var m = notes_1_1.value.m;
                    n.push({ m: m, v: -cherche(jouer(b, m), -camp, p - 1, -99999, 99999, 1) });
                }
            }
            catch (e_10_1) { e_10 = { error: e_10_1 }; }
            finally {
                try {
                    if (notes_1_1 && !notes_1_1.done && (_a = notes_1.return)) _a.call(notes_1);
                }
                finally { if (e_10) throw e_10.error; }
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
            n.v += Math.random() * f.bruit;
        }
    }
    catch (e_11_1) { e_11 = { error: e_11_1 }; }
    finally {
        try {
            if (notes_2_1 && !notes_2_1.done && (_b = notes_2.return)) _b.call(notes_2);
        }
        finally { if (e_11) throw e_11.error; }
    }
    return notes.sort(function (x, y) { return y.v - x.v; })[0].m;
}
// Images du memory : [nom, dessin dans un carré de 100 x 100]. Formes simples, couleurs franches.
var oeil = function (x, y, r) {
    if (r === void 0) { r = 4; }
    return "<circle cx=\"".concat(x, "\" cy=\"").concat(y, "\" r=\"").concat(r, "\" fill=\"#1b1718\"/><circle cx=\"").concat(x + r * .3, "\" cy=\"").concat(y - r * .35, "\" r=\"").concat(r * .35, "\" fill=\"#fff\"/>");
};
var trait = function (d, c, w) {
    if (w === void 0) { w = 5; }
    return "<path d=\"".concat(d, "\" fill=\"none\" stroke=\"").concat(c, "\" stroke-width=\"").concat(w, "\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>");
};
var forme = function (d, c) { return "<path d=\"".concat(d, "\" fill=\"").concat(c, "\"/>"); };
var rond = function (x, y, r, c) { return "<circle cx=\"".concat(x, "\" cy=\"").concat(y, "\" r=\"").concat(r, "\" fill=\"").concat(c, "\"/>"); };
var ovale = function (x, y, a, b, c, t) {
    if (t === void 0) { t = 0; }
    return "<ellipse cx=\"".concat(x, "\" cy=\"").concat(y, "\" rx=\"").concat(a, "\" ry=\"").concat(b, "\" fill=\"").concat(c, "\" transform=\"rotate(").concat(t, " ").concat(x, " ").concat(y, ")\"/>");
};
var tourne = function (n, f) { return Array.from(Array(n)).map(function (x, i) { return "<g transform=\"rotate(".concat(i * 360 / n, " 50 50)\">").concat(f, "</g>"); }).join(''); };
var IMAGES = [
    ['Les cerises', trait('M30 62Q36 30 62 12Q66 38 70 66', '#5b7d1f') + forme('M62 12Q84 4 94 22Q74 32 62 12Z', '#4c9a2a') + rond(29, 72, 20, '#d3122f') + rond(71, 75, 20, '#d3122f') + ovale(22, 65, 4, 7, '#ff9aa8', 35) + ovale(64, 68, 4, 7, '#ff9aa8', 35)],
    ['La banane', forme('M20 16Q24 10 31 13Q34 48 60 62Q78 70 92 64Q97 69 92 75Q66 96 38 76Q12 54 20 16Z', '#ffd021') + trait('M27 24Q30 56 58 71Q74 78 88 71', '#e0a400', 3) + forme('M19 18L21 7L30 6L31 15Z', '#6b4a16') + forme('M90 63L97 66L92 76L87 73Z', '#6b4a16')],
    ['Le raisin', trait('M50 28V8', '#7a5a2a', 6) + forme('M52 18Q70 0 88 14Q78 32 52 18Z', '#4c9a2a') + [[26, 36], [42, 34], [58, 34], [74, 36], [34, 50], [50, 50], [66, 50], [42, 65], [58, 65], [50, 80]].map(function (p) { return rond(p[0], p[1], 11, '#7b2fa0') + rond(p[0] - 3, p[1] - 4, 3, '#c99be0'); }).join('')],
    ['La poire', forme('M50 20Q62 20 64 38Q66 50 76 60Q88 92 50 94Q12 92 24 60Q34 50 36 38Q38 20 50 20Z', '#a8cc2e') + ovale(36, 68, 5, 11, '#dcee8c', 20) + trait('M50 22Q50 12 56 6', '#6b4a16', 6) + forme('M54 16Q70 6 80 16Q68 26 54 16Z', '#3f8a24')],
    ['La fraise', forme('M50 96Q12 72 13 42Q16 24 50 28Q84 24 87 42Q88 72 50 96Z', '#e4203a') + [[30, 46], [50, 44], [70, 46], [40, 60], [60, 60], [50, 76]].map(function (p) { return ovale(p[0], p[1], 2.5, 4, '#ffe27a'); }).join('') + forme('M50 32L30 40L32 27L14 24L34 17L50 22L66 17L86 24L68 27L70 40Z', '#3f9a2c') + trait('M50 20V7', '#3f9a2c', 6)],
    ['La carotte', trait('M66 34Q62 16 70 6M66 34Q78 22 92 22M66 34Q74 14 86 10', '#3f9a2c', 7) + forme('M56 28Q76 24 74 44Q62 72 12 92Q6 94 8 88Q28 38 56 28Z', '#f47b16') + trait('M46 40L56 48M34 54L44 62M56 58L48 52M26 70L33 75', '#c45a05', 3)],
    ['Le chat', forme('M18 46L16 10L42 26H58L84 10L82 46Z', '#f0953a') + forme('M23 30L22 19L32 26ZM77 30L78 19L68 26Z', '#ffc9b8') + ovale(50, 56, 38, 34, '#f0953a') + trait('M50 24V36M39 26L41 36M61 26L59 36', '#b9601a', 4) + oeil(35, 52, 6) + oeil(65, 52, 6) + ovale(50, 72, 17, 12, '#ffe6d0') + forme('M44 63H56L50 70Z', '#d8405c') + trait('M50 70Q48 78 41 76M50 70Q52 78 59 76', '#1b1718', 2.5) + trait('M26 66L6 62M26 72L7 76M74 66L94 62M74 72L93 76', '#1b1718', 2)],
    ['Le chien', ovale(50, 52, 32, 38, '#d8b48a') + ovale(17, 48, 12, 28, '#6f4320', 12) + ovale(83, 48, 12, 28, '#6f4320', -12) + ovale(65, 42, 12, 14, '#6f4320') + oeil(36, 43, 5) + rond(65, 43, 6.5, '#fff') + oeil(65, 43, 5) + ovale(50, 68, 20, 16, '#fff3e2') + ovale(50, 60, 9, 6.5, '#1b1718') + forme('M43 76H57V86Q50 96 43 86Z', '#ec5a74') + trait('M50 66V74M36 73Q43 80 50 74Q57 80 64 73', '#1b1718', 3)],
    ['Le poisson', forme('M66 50L96 24Q88 50 96 76Z', '#1d6fc2') + forme('M34 26Q48 6 64 28ZM40 74Q50 92 62 72Z', '#1d6fc2') + ovale(42, 50, 37, 27, '#2f9be8') + trait('M46 30Q56 50 46 70M60 34Q68 50 60 66', '#bfe3ff', 4) + rond(24, 43, 7, '#fff') + oeil(23, 43, 4) + trait('M9 57Q16 60 20 57', '#0f3f73', 3)],
    ['La coccinelle', trait('M40 20Q36 8 26 8M60 20Q64 8 74 8M16 44L5 38M13 60H2M18 76L7 84M84 44L95 38M87 60H98M82 76L93 84', '#1b1718', 4) + rond(50, 28, 17, '#1b1718') + ovale(50, 60, 37, 35, '#e2182f') + trait('M50 26V94', '#1b1718', 4) + [[32, 46], [68, 46], [27, 67], [73, 67], [40, 81], [60, 81]].map(function (p) { return rond(p[0], p[1], 6.5, '#1b1718'); }).join('') + rond(43, 20, 3.5, '#fff') + rond(57, 20, 3.5, '#fff')],
    ['Le papillon', ovale(27, 34, 25, 20, '#8a4fd0', 35) + ovale(73, 34, 25, 20, '#8a4fd0', -35) + ovale(31, 70, 18, 15, '#e65aa8', -35) + ovale(69, 70, 18, 15, '#e65aa8', 35) + rond(25, 33, 8, '#ffd84a') + rond(75, 33, 8, '#ffd84a') + rond(30, 71, 6, '#fff') + rond(70, 71, 6, '#fff') + trait('M50 28Q46 12 36 8M50 28Q54 12 64 8', '#3a2140', 3) + ovale(50, 54, 6, 30, '#3a2140')],
    ['Le canard', forme('M12 52Q24 62 40 56Q56 50 54 38Q50 12 72 12Q90 14 88 32Q86 42 78 48Q92 66 74 80Q58 90 36 84Q10 78 12 52Z', '#ffd021') + forme('M86 24Q100 26 98 34Q92 40 84 36Z', '#f47b16') + forme('M30 62Q48 56 64 62Q60 78 42 76Q32 72 30 62Z', '#e5a800') + oeil(75, 26, 4.5) + trait('M4 92Q12 86 20 92T36 92T52 92T68 92T84 92T98 92', '#2f9be8', 5)],
    ['L\'escargot', forme('M8 88Q6 80 18 80H66Q74 74 74 50Q74 38 84 38Q95 40 93 54Q90 88 70 90H12Z', '#e0b27a') + trait('M80 40L74 22M88 40L92 22', '#c08a4a', 4) + rond(74, 20, 4, '#1b1718') + rond(92, 20, 4, '#1b1718') + rond(41, 52, 31, '#a8522a') + trait('M41 52Q46 46 50 53Q50 64 38 63Q26 58 31 44Q42 32 57 42Q66 56 57 70', '#ffd9a8', 5) + trait('M84 62Q88 62 90 58', '#1b1718', 2.5)],
    ['Le hibou', forme('M20 32L18 8L38 20H62L82 8L80 32Q90 94 50 94Q10 94 20 32Z', '#8a5a34') + ovale(50, 70, 20, 20, '#e8c99a') + trait('M42 64L46 68L50 64L54 68L58 64M42 76L46 80L50 76L54 80L58 76', '#8a5a34', 3) + rond(35, 38, 16, '#fff') + rond(65, 38, 16, '#fff') + rond(36, 38, 9, '#ffb400') + rond(64, 38, 9, '#ffb400') + rond(36, 38, 5, '#1b1718') + rond(64, 38, 5, '#1b1718') + forme('M44 47H56L50 58Z', '#f47b16') + trait('M38 94V97M44 94V97M56 94V97M62 94V97', '#f47b16', 4)],
    ['Le soleil', tourne(12, forme('M44 22L50 3L56 22Z', '#f79a0a')) + rond(50, 50, 27, '#ffcf1f') + oeil(41, 46, 3.5) + oeil(59, 46, 3.5) + trait('M39 57Q50 68 61 57', '#a85a00', 3.5) + rond(34, 56, 4, '#ff9f5a') + rond(66, 56, 4, '#ff9f5a')],
    ['La lune', rond(50, 50, 46, '#17305f') + forme('M58 14A37 37 0 1 0 84 66A31 31 0 0 1 58 14Z', '#ffe58a') + rond(74, 28, 3, '#fff') + rond(84, 46, 2.5, '#fff') + rond(66, 46, 2.5, '#fff')],
    ['Le parapluie', trait('M50 12V80Q50 92 61 92Q71 92 71 82', '#6b4a16', 5) + forme('M6 54Q10 14 50 12Q90 14 94 54Q86 46 77 54Q68 46 59 54Q50 46 41 54Q32 46 23 54Q14 46 6 54Z', '#1c8f8a') + forme('M23 54Q26 22 50 12Q74 22 77 54Q68 46 59 54Q50 46 41 54Q32 46 23 54Z', '#5fd0c4') + forme('M41 54Q42 26 50 12Q58 26 59 54Q50 46 41 54Z', '#1c8f8a') + trait('M50 12V6', '#6b4a16', 5)],
    ['La maison', forme('M68 14H79V36H68Z', '#8a4a34') + forme('M16 46H84V92H16Z', '#ffe9c4') + forme('M4 50L50 10L96 50Z', '#cf3a26') + forme('M42 62H60V92H42Z', '#2d6aa8') + rond(56, 78, 2, '#ffd84a') + forme('M22 58H36V72H22ZM66 58H80V72H66Z', '#7cc8f0') + trait('M29 58V72M22 65H36M73 58V72M66 65H80', '#fff', 2) + forme('M4 92H96V97H4Z', '#4c9a2a')],
    ['La marguerite', trait('M50 50V97', '#3f8a24', 6) + forme('M50 84Q62 64 82 70Q74 88 50 84Z', '#4c9a2a') + '<g transform="translate(6 -4) scale(.88)">' + tourne(10, '<ellipse cx="50" cy="24" rx="8.5" ry="17" fill="#fff" stroke="#8fb0cf" stroke-width="2"/>') + rond(50, 50, 13, '#ffc21a') + '</g>'],
    ['La tulipe', trait('M50 50V96', '#3f8a24', 6) + forme('M50 92Q22 86 18 54Q42 62 50 92ZM50 92Q78 86 82 54Q58 62 50 92Z', '#4c9a2a') + forme('M26 10Q38 14 41 24L50 6L59 24Q62 14 74 10Q82 58 50 58Q18 58 26 10Z', '#f0569a') + forme('M50 6Q70 36 50 58Q30 36 50 6Z', '#ff9cc6')],
    ['Le sapin', forme('M43 80H57V96H43Z', '#7a4a20') + forme('M50 6L72 34H28ZM50 22L80 58H20ZM50 42L90 84H10Z', '#1f7a3c') + rond(42, 48, 4, '#e2182f') + rond(60, 52, 4, '#ffd021') + rond(32, 74, 4, '#ffd021') + rond(52, 70, 4, '#2f9be8') + rond(70, 75, 4, '#e2182f') + rond(50, 28, 4, '#2f9be8')],
    ['Le champignon', forme('M36 52H64Q62 72 70 90Q50 98 30 90Q38 72 36 52Z', '#fff0d6') + trait('M37 56Q38 74 31 90M63 56Q62 74 69 90', '#d9b98a', 2.5) + forme('M6 56Q8 10 50 10Q92 10 94 56Q50 68 6 56Z', '#d8232f') + rond(34, 30, 8, '#fff') + rond(62, 24, 6, '#fff') + rond(76, 44, 8, '#fff') + rond(50, 46, 7, '#fff') + rond(20, 48, 5, '#fff')],
    ['La tasse de café', trait('M34 30Q26 22 34 14T34 2M52 30Q44 22 52 14T52 2', '#9aa3ad', 4) + trait('M72 48Q94 44 90 60Q86 72 68 70', '#2867b0', 7) + forme('M14 38H76Q78 84 58 84H32Q12 84 14 38Z', '#2f7fd6') + ovale(45, 39, 31, 7, '#5a3015') + forme('M4 86H86Q80 95 66 95H24Q10 95 4 86Z', '#174f8f') + trait('M22 58H68', '#fff', 5)],
    ['Le gâteau', forme('M14 50H86V90H14Z', '#f6d9a8') + forme('M14 64H86V72H14Z', '#c22a4c') + forme('M10 46Q10 38 20 38H80Q90 38 90 46V54Q84 64 78 54Q71 66 64 54Q57 64 50 54Q43 66 36 54Q29 64 22 54Q16 64 10 54Z', '#ff9cc6') + forme('M4 90H96V96H4Z', '#8a96a3') + [30, 50, 70].map(function (x) { return forme("M".concat(x - 3, " 20H").concat(x + 3, "V38H").concat(x - 3, "Z"), '#2f9be8') + ovale(x, 13, 4, 7, '#ff9a0a'); }).join('')],
    ['Le cœur', forme('M50 92Q4 58 6 32Q10 8 32 10Q46 12 50 26Q54 12 68 10Q90 8 94 32Q96 58 50 92Z', '#e4203a') + ovale(25, 30, 7, 12, '#ff94a4', 35)],
    ['La clé', '<g transform="rotate(-40 50 50)">' + '<circle cx="24" cy="50" r="17" fill="none" stroke="#c98a00" stroke-width="10"/>' + forme('M40 45H96V55H92V70H82V55H76V66H66V55H40Z', '#c98a00') + '</g>'],
    ['La voiture', forme('M22 48L34 26H66L82 48Z', '#b81a2c') + forme('M31 46L38 32H49V46ZM54 32H63L73 46H54Z', '#bfe6fa') + forme('M6 52Q8 46 18 46H84Q96 48 96 60V72H4Z', '#e4323f') + rond(26, 73, 13, '#22262b') + rond(74, 73, 13, '#22262b') + rond(26, 73, 5.5, '#cfd5db') + rond(74, 73, 5.5, '#cfd5db') + forme('M88 53H96V60H88Z', '#ffe169')],
    ['Le bateau', trait('M48 8V72', '#6b4a16', 5) + forme('M52 12Q84 36 86 64H52Z', '#fff') + trait('M52 12Q84 36 86 64H52Z', '#1d5fa8', 3) + forme('M43 20V64H16Q22 38 43 20Z', '#f79a0a') + forme('M8 70H92Q86 90 72 90H28Q14 90 8 70Z', '#a8522a') + trait('M2 93Q10 87 18 93T34 93T50 93T66 93T82 93T98 93', '#2f9be8', 6)],
    ['La montgolfière', trait('M34 62L42 80M66 62L58 80', '#6b4a16', 3) + rond(50, 37, 33, '#f7b500') + forme('M50 4Q20 30 40 68H60Q80 30 50 4Z', '#d8232f') + forme('M50 4Q40 30 46 69H54Q60 30 50 4Z', '#f7b500') + forme('M34 62H66L60 71H40Z', '#a01422') + forme('M39 80H61L58 96H42Z', '#a8683a') + trait('M41 87H59', '#6b4a16', 2.5)],
    ['Le réveil', trait('M26 84L18 95M74 84L82 95', '#17457f', 7) + ovale(24, 18, 15, 10, '#17457f', -38) + ovale(76, 18, 15, 10, '#17457f', 38) + rond(50, 54, 38, '#17457f') + rond(50, 54, 30, '#fff') + trait('M50 28V32M50 76V80M24 54H28M72 54H76', '#17457f', 4) + trait('M50 54V38M50 54L63 61', '#d3122f', 5) + rond(50, 54, 4, '#1b1718')],
    ['Les lunettes', trait('M10 46Q8 26 20 22M90 46Q92 26 80 22', '#2b8a5a', 6) + '<circle cx="27" cy="56" r="20" fill="#d8f3ff" stroke="#2b8a5a" stroke-width="7"/><circle cx="73" cy="56" r="20" fill="#d8f3ff" stroke="#2b8a5a" stroke-width="7"/>' + trait('M46 52Q50 46 54 52', '#2b8a5a', 6) + trait('M18 56L27 46M64 56L73 46', '#fff', 4)],
];
{
    var $_1 = function (id) { return document.getElementById(id); };
    var CLE_1 = 'jeux-mamie';
    var THEMES_1 = [].concat.apply([], __spreadArray([], __read(Object.keys(BANQUE).map(function (f) { return Object.keys(BANQUE[f]).map(function (nom) { return ({ f: f, nom: nom, mots: BANQUE[f][nom].split(', ') }); }); })), false));
    var memo_1 = { niveau: 0, finies: {}, rang: {}, trouves: null, dames: null };
    var garder_1 = function () { try {
        localStorage.setItem(CLE_1, JSON.stringify(memo_1));
    }
    catch (e) { } };
    /* ---------- Voix et couleurs ---------- */
    var VOIX_1 = window.speechSynthesis && window.SpeechSynthesisUtterance ? window.speechSynthesis : null;
    var phrase_1; // gardée ici, sinon Safari peut l'oublier avant la fin
    function lis(t) {
        if (!VOIX_1 || memo_1.muet || !t)
            return;
        VOIX_1.cancel();
        phrase_1 = new SpeechSynthesisUtterance(t);
        phrase_1.lang = 'fr-FR';
        phrase_1.rate = .9;
        VOIX_1.speak(phrase_1);
    }
    function reglages() {
        document.documentElement.className = memo_1.noir ? 'noir' : '';
        $_1('modeFond').textContent = memo_1.noir ? 'Fond clair' : 'Fond noir';
        $_1('modeVoix').textContent = memo_1.muet ? 'Voix : non' : 'Voix : oui';
        $_1('modeVoix').hidden = !VOIX_1;
    }
    $_1('modeFond').onclick = function () { memo_1.noir = !memo_1.noir; garder_1(); reglages(); lis(memo_1.noir ? 'Fond noir' : 'Fond clair'); };
    $_1('modeVoix').onclick = function () { memo_1.muet = !memo_1.muet; if (memo_1.muet && VOIX_1)
        VOIX_1.cancel(); garder_1(); reglages(); lis('La voix est activée'); };
    /* ---------- Navigation ---------- */
    var VUES_1 = { accueil: 'accueil', themes: 'themes', grille: 'grilleVue', dames: 'dames', fleches: 'flechesListe', fleche: 'flecheVue', memory: 'memory' };
    function montrer() {
        var v = location.hash.slice(1);
        if (!VUES_1[v] || (v === 'grille' && !(memo_1.trouves && memo_1.trouves.v === TAILLE)) || (v === 'fleche' && !memo_1.fl))
            v = 'accueil';
        for (var k in VUES_1)
            $_1(VUES_1[k]).hidden = k !== v;
        $_1('bravo').hidden = $_1('dRegles').hidden = $_1('dOptions').hidden = true;
        if (VOIX_1)
            VOIX_1.cancel();
        scrollTo(0, 0);
        if (v === 'themes')
            dessinerThemes();
        if (v === 'grille')
            ouvrirGrille();
        if (v === 'memory')
            ouvrirMemory();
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
        var e_13, _a;
        var L = document.documentElement.clientWidth, H = window.innerHeight;
        if (!$_1('flecheVue').hidden)
            taillerFleche(L, H);
        if (!$_1('memory').hidden)
            taillerMemory(L, H);
        try {
            for (var _b = __values(['grilleVue', 'dames']), _c = _b.next(); !_c.done; _c = _b.next()) {
                var id = _c.value;
                var v = $_1(id);
                if (v.hidden)
                    continue;
                var large = L >= 820 && L > H, tete = v.querySelector('header').offsetHeight;
                v.className = large ? 'jeu large' : 'jeu';
                var place = large ? Math.min(L * .62, H - tete - 18) : Math.min(L - 16, Math.max(290, H - tete - v.querySelector('aside').offsetHeight - 28));
                var cote = Math.floor(place / 10) * 10;
                v.querySelector('.cadre').style.width = cote + 'px';
                if (id === 'dames')
                    $_1('damier').style.height = cote - 12 + 'px';
                else {
                    $_1('grille').style.height = cote + 'px';
                    $_1('cases').style.fontSize = cote * .085 + 'px';
                    $_1('cases').style.lineHeight = (cote - 8) / TAILLE + 'px';
                }
            }
        }
        catch (e_13_1) { e_13 = { error: e_13_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_13) throw e_13.error; }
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
        for (var _c = __values(document.querySelectorAll('[data-va]')), _d = _c.next(); !_d.done; _d = _c.next()) {
            var b = _d.value;
            _loop_1(b);
        }
    }
    catch (e_1_1) { e_1 = { error: e_1_1 }; }
    finally {
        try {
            if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
        }
        finally { if (e_1) throw e_1.error; }
    }
    var _loop_2 = function (id, vue) {
        $_1(id).onclick = function () { lis($_1(id).lastChild.textContent); aller_1(vue); };
    };
    try {
        // Le nom est lu pendant l'appui : Safari n'autorise la voix qu'après un premier toucher.
        for (var _e = __values([['versMots', 'themes'], ['versFleches', 'fleches'], ['versMemory', 'memory'], ['versDames', 'dames']]), _f = _e.next(); !_f.done; _f = _e.next()) {
            var _g = __read(_f.value, 2), id = _g[0], vue = _g[1];
            _loop_2(id, vue);
        }
    }
    catch (e_2_1) { e_2 = { error: e_2_1 }; }
    finally {
        try {
            if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
        }
        finally { if (e_2) throw e_2.error; }
    }
    function boite(titre, texte, oui, faire, non, sinon) {
        $_1('bravoTitre').textContent = titre;
        $_1('bravoTexte').textContent = texte;
        $_1('bravoOui').textContent = oui;
        $_1('bravoNon').textContent = non;
        $_1('bravoOui').onclick = function () { $_1('bravo').hidden = true; faire(); };
        $_1('bravoNon').onclick = function () { $_1('bravo').hidden = true; if (sinon)
            sinon(); };
        $_1('bravo').hidden = false;
        lis(titre + ' ' + texte);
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
                var _h = __read(l < 2 ? ['#000', '#2c2729', '#6a6063'] : ['#a99a78', '#fffdf6', '#d9cdb2'], 3), a = _h[0], b = _h[1], d = _h[2];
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
    $_1('miniMemory').innerHTML = [[62, 14, 0], [206, 14, -1], [62, 156, -1], [206, 156, 0]].map(function (_a) {
        var _b = __read(_a, 3), x = _b[0], y = _b[1], n = _b[2];
        return "<rect x=\"".concat(x + 6, "\" y=\"").concat(y + 8, "\" width=\"132\" height=\"132\" rx=\"16\" fill=\"#d7c9cb\"/><rect x=\"").concat(x, "\" y=\"").concat(y, "\" width=\"132\" height=\"132\" rx=\"16\" fill=\"").concat(n < 0 ? '#b3122b' : '#fff', "\" stroke=\"#1b1718\" stroke-width=\"4\"/>") +
            (n < 0 ? "<path d=\"M".concat(x + 24, " ").concat(y + 66, "L").concat(x + 66, " ").concat(y + 24, "L").concat(x + 108, " ").concat(y + 66, "L").concat(x + 66, " ").concat(y + 108, "Z\" fill=\"#ffb3bf\"/>") : "<g transform=\"translate(".concat(x + 14, " ").concat(y + 14, ") scale(1.04)\">").concat(IMAGES[n][1], "</g>"));
    }).join('');
    /* ---------- Choix du thème ---------- */
    var EXPLIQUE_1 = ['Les mots se lisent vers la droite ou vers le bas.', 'Il y a aussi des mots en diagonale.', 'Les mots vont dans tous les sens, même à l\'envers.'];
    function dessinerThemes() {
        var e_14, _a;
        try {
            for (var _b = __values($_1('nivMots').children), _c = _b.next(); !_c.done; _c = _b.next()) {
                var b = _c.value;
                b.setAttribute('aria-pressed', +b.dataset.n === memo_1.niveau);
            }
        }
        catch (e_14_1) { e_14 = { error: e_14_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_14) throw e_14.error; }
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
    var TEINTES_1 = ['#a9dcf5', '#ffc2cb', '#c3e8a4', '#ffc98a', '#d9c4f5', '#a5e6d8'], SOMBRES_1 = ['#0b4f8a', '#8a1538', '#1f6a24', '#8a4a00', '#5a2a9a', '#006a60'];
    var cible_1 = 0, avisMots_1 = '', grille_1, ancre_1 = null, depart_1 = null, bout_1 = null, minuterie_1;
    function commencer(t) {
        var g = memo_1.trouves;
        if (!g || g.v !== TAILLE || g.t !== t || g.niveau !== memo_1.niveau || g.mots.length >= MOTS_PAR_GRILLE)
            nouvelleGrille(t);
        aller_1('grille');
    }
    function nouvelleGrille(t) {
        var n = memo_1.rang[t] | 0;
        memo_1.rang[t] = n + 1;
        memo_1.trouves = { v: TAILLE, t: t, n: n, niveau: memo_1.niveau, mots: [] };
        garder_1();
    }
    function ouvrirGrille() {
        var g = memo_1.trouves;
        grille_1 = creerGrille(THEMES_1[g.t].mots, g.t, g.n, g.niveau);
        ancre_1 = depart_1 = null;
        clearTimeout(minuterie_1);
        $_1('cases').innerHTML = grille_1.lettres.map(function (l, i) { return "<span style=\"left:".concat(i % TAILLE * 12.5, "%;top:").concat(Math.floor(i / TAILLE) * 12.5, "%\">").concat(l, "</span>"); }).join('');
        avisMots_1 = '';
        cible_1 = -1;
        dessinerGrille();
        chercher(1, THEMES_1[g.t].nom + '. ');
    }
    // Un seul mot affiché à la fois, en énorme. Les flèches passent au mot suivant ; n'importe quel mot de la liste compte.
    var restant_1 = function (m) { return !memo_1.trouves.mots.some(function (x) { return x.l === m.l; }); };
    function chercher(pas, avant) {
        if (avant === void 0) { avant = ''; }
        var n = grille_1.mots.length;
        for (var k = 0; k < n; k++) {
            cible_1 = (cible_1 + pas + n) % n;
            if (restant_1(grille_1.mots[cible_1]))
                break;
        }
        avisMots_1 = '';
        consigne();
        lis(avant + 'Cherchez : ' + grille_1.mots[cible_1].nom);
    }
    function consigne() {
        var reste = grille_1.mots.filter(restant_1).length;
        $_1('msgMots').innerHTML = avisMots_1 || "<small>".concat(ancre_1 !== null ? 'Touchez la dernière lettre' : reste > 1 ? 'Encore ' + reste + ' mots' : 'Dernier mot', "</small><b>").concat(grille_1.mots[cible_1].nom, "</b>");
    }
    function dire(t, suite) {
        avisMots_1 = t;
        consigne();
        lis(t);
        clearTimeout(minuterie_1);
        minuterie_1 = setTimeout(function () { avisMots_1 = ''; if ($_1('grilleVue').hidden)
            return; if (suite)
            suite();
        else
            consigne(); }, 3000);
    }
    $_1('motAvant').onclick = function () { clearTimeout(minuterie_1); chercher(-1); };
    $_1('motApres').onclick = function () { clearTimeout(minuterie_1); chercher(1); };
    $_1('msgMots').onclick = function () { return lis('Cherchez : ' + grille_1.mots[cible_1].nom + '. ' + __spreadArray([], __read(grille_1.mots[cible_1].l), false).join(', ')); };
    var trait_1 = function (a, b, k) { return "<line x1=\"".concat(a % TAILLE + .5, "\" y1=\"").concat(Math.floor(a / TAILLE) + .5, "\" x2=\"").concat(b % TAILLE + .501, "\" y2=\"").concat(Math.floor(b / TAILLE) + .5, "\" stroke=\"").concat(k, "\"/>"); };
    function dessinerGrille() {
        var f = memo_1.trouves.mots;
        var s = f.map(function (x, i) { return trait_1(x.a, x.b, (memo_1.noir ? SOMBRES_1 : TEINTES_1)[i % 6]); }).join('');
        var vif = memo_1.noir ? '#d00020' : '#ffd000';
        if (depart_1 !== null && bout_1 !== null)
            s += trait_1(depart_1, bout_1, vif);
        else if (ancre_1 !== null)
            s += trait_1(ancre_1, ancre_1, vif);
        $_1('traits').innerHTML = s;
    }
    function caseSous(e) {
        var r = $_1('cases').getBoundingClientRect(), b = function (v) { return Math.max(0, Math.min(TAILLE - 1, Math.floor(v * TAILLE))); };
        return b((e.clientY - r.top) / r.height) * TAILLE + b((e.clientX - r.left) / r.width);
    }
    function aligner(a, b) {
        var la = Math.floor(a / TAILLE), ca = a % TAILLE, dl = Math.floor(b / TAILLE) - la, dc = b % TAILLE - ca;
        var o = Math.round(Math.atan2(dl, dc) / (Math.PI / 4)) * Math.PI / 4;
        var sl = Math.round(Math.sin(o)), sc = Math.round(Math.cos(o));
        var n = Math.max(Math.abs(dl), Math.abs(dc));
        var bon = function (v) { return v >= 0 && v < TAILLE; };
        while (n && !(bon(la + sl * n) && bon(ca + sc * n)))
            n--;
        return (la + sl * n) * TAILLE + ca + sc * n;
    }
    function lire(a, b) {
        var dl = Math.floor(b / TAILLE) - Math.floor(a / TAILLE), dc = b % TAILLE - a % TAILLE, n = Math.max(Math.abs(dl), Math.abs(dc));
        var t = '';
        for (var i = 0; i <= n; i++)
            t += grille_1.lettres[a + (n ? (dl * TAILLE + dc) / n * i : 0)];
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
        var fini = f.length === grille_1.mots.length;
        dire('Bravo ! ' + m.nom, fini ? function () { } : function () { if (restant_1(grille_1.mots[cible_1]))
            consigne();
        else
            chercher(1); });
        if (fini) {
            var i_1 = memo_1.trouves.t;
            memo_1.finies[i_1] = (memo_1.finies[i_1] | 0) + 1;
            setTimeout(function () { if (!$_1('grilleVue').hidden)
                boite('Bravo !', 'Vous avez trouvé tous les mots.', 'Une autre grille', function () { nouvelleGrille(i_1); ouvrirGrille(); }, 'Changer de thème', function () { return aller_1('themes'); }); }, 1800);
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
            consigne();
        }
        else if (ancre_1 === a) {
            ancre_1 = null;
            consigne();
        }
        else if (aligner(ancre_1, a) !== a) {
            ancre_1 = a;
            consigne();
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
        var e_15, _a;
        var m = grille_1.mots[cible_1];
        if (!restant_1(m))
            return;
        try {
            for (var _b = __values($_1('cases').querySelectorAll('.indice')), _c = _b.next(); !_c.done; _c = _b.next()) {
                var x = _c.value;
                x.classList.remove('indice');
            }
        }
        catch (e_15_1) { e_15 = { error: e_15_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_15) throw e_15.error; }
        }
        var c = $_1('cases').children[m.debut];
        c.classList.add('indice');
        setTimeout(function () { return c.classList.remove('indice'); }, 6000);
        dire(m.nom + ' commence sur la case rouge');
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
            return etape_1 ? 'Continuez la prise' : 'Touchez une case à rond blanc';
        var qui = D_1.adeux ? (D_1.camp === 1 ? 'Aux blancs' : 'Aux noirs') : 'À vous';
        return possibles_1[0].pris.length ? qui + ' : il faut prendre !' : qui + ' de jouer';
    }
    var NOMS_1 = { 1: 'pion blanc', 2: 'dame blanche', '-1': 'pion noir', '-2': 'dame noire' };
    function dessinerDames(b, pris) {
        var e_16, _a;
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
        var t = textes();
        if (t !== '...' && t !== $_1('msgDames').textContent)
            lis(t);
        $_1('msgDames').textContent = t;
        try {
            for (var _b = __values($_1('nivDames').children), _c = _b.next(); !_c.done; _c = _b.next()) {
                var x = _c.value;
                x.setAttribute('aria-pressed', +x.dataset.n === D_1.niveau);
            }
        }
        catch (e_16_1) { e_16 = { error: e_16_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_16) throw e_16.error; }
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
                        $_1('msgDames').textContent = possibles_1[0].pris.length ? 'Prenez avec un pion sur fond bleu' : 'Ce pion est bloqué';
                    if (!miens.length)
                        lis($_1('msgDames').textContent);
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
        var e_17, _a;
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
            catch (e_17_1) { e_17 = { error: e_17_1 }; }
            finally {
                try {
                    if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
                }
                finally { if (e_17) throw e_17.error; }
            }
        }
    };
    $_1('adeux').onclick = function () { jeton_1++; D_1.adeux = !D_1.adeux; tour(); tailler(); $_1('dOptions').hidden = true; };
    $_1('nouvelle').onclick = function () { $_1('dOptions').hidden = true; if (!D_1.passe.length || D_1.fin)
        recommencer();
    else
        boite('Recommencer ?', 'La partie en cours sera effacée.', 'Oui, recommencer', recommencer, 'Non, continuer'); };
    $_1('options').onclick = function () { return $_1('dOptions').hidden = false; };
    $_1('fermeOptions').onclick = function () { return $_1('dOptions').hidden = true; };
    $_1('msgDames').onclick = function () { return lis($_1('msgDames').textContent); };
    $_1('regles').onclick = function () { $_1('dOptions').hidden = true; $_1('dRegles').hidden = false; lis($_1('dRegles').textContent); };
    $_1('fermeRegles').onclick = function () { $_1('dRegles').hidden = true; if (VOIX_1)
        VOIX_1.cancel(); };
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
        var parCase = {};
        F_1.forEach(function (m, i) { return (parCase[m.c] = parCase[m.c] || []).push(i); });
        var h = '';
        for (var i = 0; i < LF_1 * HF_1; i++) {
            var pos = "left:".concat(i % LF_1 * 12.5, "%;top:").concat(Math.floor(i / LF_1) * 100 / HF_1, "%");
            var d = parCase[i];
            if (d) {
                d.sort(function (a, b) { return F_1[b].sort - F_1[a].sort; });
                h += "<button class=\"def\" data-m=\"".concat(d.join(), "\" style=\"").concat(pos, "\" aria-label=\"D\u00E9finition\">?</button>");
            }
            else
                h += "<button class=\"lettre\" data-i=\"".concat(i, "\" style=\"").concat(pos, "\"><b></b></button>");
        }
        $_1('tableau').innerHTML = h;
        var _loop_4 = function (c) {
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
            _loop_4(c);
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
        lireDef();
    }
    function dessinerFleche() {
        var e_18, _a, e_19, _b;
        var m = F_1[actif_1], s = lettresF_1();
        try {
            for (var _c = __values($_1('tableau').querySelectorAll('.lettre')), _d = _c.next(); !_d.done; _d = _c.next()) {
                var b = _d.value;
                var i = +b.dataset.i;
                b.firstChild.textContent = s[i];
                b.className = 'lettre' + (s[i] !== ' ' ? ' pose' : '') + (i === curseur_1 ? ' ici' : m.cases.indexOf(i) >= 0 ? ' mot' : '') + (fautes_1.indexOf(i) >= 0 ? ' faute' : '');
                b.setAttribute('aria-label', "ligne ".concat(Math.floor(i / LF_1) + 1, ", colonne ").concat(i % LF_1 + 1, ", ").concat(s[i] === ' ' ? 'vide' : s[i]));
            }
        }
        catch (e_18_1) { e_18 = { error: e_18_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_18) throw e_18.error; }
        }
        try {
            for (var _e = __values($_1('tableau').querySelectorAll('.def')), _f = _e.next(); !_f.done; _f = _e.next()) {
                var b = _f.value;
                b.className = 'def' + (b.dataset.m.split(',').indexOf('' + actif_1) >= 0 ? ' actif' : '');
            }
        }
        catch (e_19_1) { e_19 = { error: e_19_1 }; }
        finally {
            try {
                if (_f && !_f.done && (_b = _e.return)) _b.call(_e);
            }
            finally { if (e_19) throw e_19.error; }
        }
        $_1('defGrande').innerHTML = avis_1 ? "<span>".concat(avis_1, "</span>") : "<span>".concat(m.def, "</span><div aria-label=\"").concat(m.mot.length, " lettres\">").concat(m.cases.map(function (i) { return "<i class=\"".concat(i === curseur_1 ? 'ici' : '', "\">").concat(s[i] === ' ' ? '&nbsp;' : s[i], "</i>"); }).join(''), "</div>");
        ajusterDef();
    }
    // Le plus gros texte possible dans le bandeau
    function ajusterDef() {
        var d = $_1('defGrande'), t = d.firstChild;
        var p = d.clientWidth < 400 ? 30 : 50;
        if (!t)
            return;
        do
            d.style.fontSize = p + 'px';
        while ((t.offsetHeight > d.clientHeight - (avis_1 ? 6 : d.lastChild.offsetHeight + 14) || t.scrollWidth > t.clientWidth) && --p > 18);
    }
    // Lit la définition et, s'il y en a, les lettres déjà posées
    function lireDef() {
        var m = F_1[actif_1], s = m.cases.map(function (i) { return lettresF_1()[i]; });
        lis("".concat(m.def, ". ").concat(m.mot.length, " lettres.") + (s.some(function (x) { return x !== ' '; }) ? ' ' + s.map(function (x) { return x === ' ' ? 'vide' : x; }).join(', ') : ''));
    }
    $_1('defGrande').onclick = function () { return lireDef(); };
    function annoncer(t) { avis_1 = t; lis(t); dessinerFleche(); clearTimeout(minF_1); minF_1 = setTimeout(function () { avis_1 = ''; if (F_1)
        dessinerFleche(); }, 3500); }
    // Taille des cases, puis plus gros texte possible dans chaque définition
    function taillerFleche(L, H) {
        var v = $_1('flecheVue'), large = L >= 820 && L > H, tete = v.querySelector('header').offsetHeight;
        v.className = large ? 'jeu large' : 'jeu';
        var bh = $_1('bandeau').offsetHeight;
        var haut = H - tete - bh - (large ? 24 : v.querySelector('aside').offsetHeight + 34);
        var c = Math.floor(Math.min(Math.max(large ? 0 : 230, haut) / HF_1, (large ? L - 470 : L - 20) / LF_1));
        v.querySelector('.cadre').style.width = c * LF_1 + 6 + 'px';
        $_1('tableau').style.height = c * HF_1 + 'px';
        $_1('tableau').style.fontSize = c * .74 + 'px';
        ajusterDef();
    }
    $_1('tableau').onclick = function (e) {
        var b = e.target.closest('button');
        if (!b)
            return;
        if (b.dataset.m) {
            var d = b.dataset.m.split(',');
            return activer(+d[(d.indexOf('' + actif_1) + 1) % d.length]);
        } // deux définitions : un second appui montre l'autre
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
        lis(l);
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
    /* ---------- Memory ---------- */
    // memo.mem = { niv, cartes: [numéros d'images], ok: [1 si trouvée], coups }
    var PLATEAUX_1 = [[3, 2], [4, 3], [4, 4]]; // colonnes x lignes
    var vues_1 = [], montre_1 = 0, finMem_1;
    var image_1 = function (n) { return "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\">".concat(IMAGES[n][1], "</svg>"); };
    function nouveauMemory() {
        var niv = memo_1.mem ? memo_1.mem.niv : 0, avant = memo_1.mem ? memo_1.mem.cartes : [];
        var n = PLATEAUX_1[niv][0] * PLATEAUX_1[niv][1] / 2;
        // d'abord les images absentes de la partie précédente, pour varier
        var tas = melange(IMAGES.map(function (x, i) { return i; }), Math.random), choix = tas.filter(function (i) { return avant.indexOf(i) < 0; }).concat(tas.filter(function (i) { return avant.indexOf(i) >= 0; })).slice(0, n);
        memo_1.mem = { niv: niv, cartes: melange(choix.concat(choix), Math.random), ok: [], coups: 0 };
        garder_1();
        ouvrirMemory();
    }
    function ouvrirMemory() {
        var e_20, _a;
        if (!memo_1.mem || memo_1.mem.cartes.length !== PLATEAUX_1[memo_1.mem.niv][0] * PLATEAUX_1[memo_1.mem.niv][1] || memo_1.mem.cartes.every(function (c, i) { return memo_1.mem.ok[i]; }))
            return nouveauMemory();
        clearTimeout(montre_1);
        clearTimeout(finMem_1);
        montre_1 = 0;
        vues_1 = [];
        $_1('cartes').innerHTML = memo_1.mem.cartes.map(function (c, i) { return "<button data-i=\"".concat(i, "\"></button>"); }).join('');
        try {
            for (var _b = __values($_1('nivMemory').children), _c = _b.next(); !_c.done; _c = _b.next()) {
                var b = _c.value;
                b.setAttribute('aria-pressed', +b.dataset.n === memo_1.mem.niv);
            }
        }
        catch (e_20_1) { e_20 = { error: e_20_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_20) throw e_20.error; }
        }
        dessinerMemory('Touchez deux cartes');
        tailler();
    }
    function dessinerMemory(texte) {
        var e_21, _a;
        var m = memo_1.mem;
        try {
            for (var _b = __values($_1('cartes').children), _c = _b.next(); !_c.done; _c = _b.next()) {
                var b = _c.value;
                var i = +b.dataset.i, vue = montre_1 || m.ok[i] || vues_1.indexOf(i) >= 0;
                var c = (vue ? 'vue' : 'dos') + (m.ok[i] ? ' paire' : '');
                if (b.className !== c) {
                    b.innerHTML = vue ? image_1(m.cartes[i]) : i + 1;
                    b.className = c;
                }
                b.setAttribute('aria-label', "Carte ".concat(i + 1, " : ").concat(vue ? IMAGES[m.cartes[i]][0] : 'cachée'));
            }
        }
        catch (e_21_1) { e_21 = { error: e_21_1 }; }
        finally {
            try {
                if (_c && !_c.done && (_a = _b.return)) _a.call(_b);
            }
            finally { if (e_21) throw e_21.error; }
        }
        $_1('msgMemory').textContent = texte;
        lis(texte);
    }
    $_1('cartes').onclick = function (e) {
        var b = e.target.closest('button'), m = memo_1.mem;
        if (!b || montre_1)
            return;
        var i = +b.dataset.i;
        if (m.ok[i] || (vues_1.length === 1 && vues_1[0] === i))
            return;
        // Deux cartes différentes restent visibles tant qu'on n'en touche pas une autre : aucun délai à respecter.
        if (vues_1.length === 2)
            vues_1 = [];
        vues_1.push(i);
        var nom = IMAGES[m.cartes[i]][0];
        if (vues_1.length === 1)
            return dessinerMemory(nom + ' : où est l\'autre\u00a0?');
        m.coups++;
        if (m.cartes[vues_1[0]] !== m.cartes[i]) {
            garder_1();
            return dessinerMemory(nom + '. Pas pareil, continuez');
        }
        m.ok[vues_1[0]] = m.ok[i] = 1;
        vues_1 = [];
        garder_1();
        dessinerMemory(nom + '. Bravo, une paire !');
        if (m.cartes.every(function (c, k) { return m.ok[k]; }))
            finMem_1 = setTimeout(function () {
                if (!$_1('memory').hidden)
                    boite('Bravo !', "Vous avez trouv\u00E9 les ".concat(m.cartes.length / 2, " paires en ").concat(m.coups, " coups."), 'Rejouer', nouveauMemory, 'Accueil', function () { return aller_1('accueil'); });
            }, 1200);
    };
    $_1('nivMemory').onclick = function (e) { var b = e.target.closest('button'); if (b && +b.dataset.n !== memo_1.mem.niv) {
        memo_1.mem.niv = +b.dataset.n;
        nouveauMemory();
    } };
    $_1('nouveauMemory').onclick = nouveauMemory;
    $_1('msgMemory').onclick = function () { return lis($_1('msgMemory').textContent); };
    $_1('montrer').onclick = function () {
        if (montre_1)
            return;
        vues_1 = [];
        montre_1 = setTimeout(function () { montre_1 = 0; if (!$_1('memory').hidden)
            dessinerMemory('Touchez deux cartes'); }, 4000);
        dessinerMemory('Regardez bien…');
    };
    function taillerMemory(L, H) {
        var e_22, _a;
        var v = $_1('memory'), large = L >= 820 && L > H, tete = v.querySelector('header').offsetHeight;
        v.className = large ? 'jeu large' : 'jeu';
        var _b = __read(PLATEAUX_1[memo_1.mem.niv], 2), C = _b[0], R = _b[1];
        var haut = large ? H - tete - 28 : Math.max(300, H - tete - v.querySelector('aside').offsetHeight - 42);
        var c = Math.floor(Math.min(haut / R, (large ? L - 330 : L - 16) / C, 380));
        v.querySelector('.cadre').style.width = c * C + 'px';
        $_1('cartes').style.height = c * R + 'px';
        $_1('cartes').style.fontSize = c * .5 + 'px';
        try {
            for (var _c = __values($_1('cartes').children), _d = _c.next(); !_d.done; _d = _c.next()) {
                var b = _d.value;
                var i = +b.dataset.i;
                b.style.width = b.style.height = c - 10 + 'px';
                b.style.left = i % C * c + 5 + 'px';
                b.style.top = Math.floor(i / C) * c + 5 + 'px';
            }
        }
        catch (e_22_1) { e_22 = { error: e_22_1 }; }
        finally {
            try {
                if (_d && !_d.done && (_a = _c.return)) _a.call(_c);
            }
            finally { if (e_22) throw e_22.error; }
        }
    }
    /* ---------- Démarrage ---------- */
    var demarrer = function () {
        try {
            Object.assign(memo_1, JSON.parse(localStorage.getItem(CLE_1)) || {});
        }
        catch (e) { }
        reglages();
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
