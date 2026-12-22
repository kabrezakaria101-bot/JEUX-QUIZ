// Génération gratuite de questions, directement dans le navigateur (sans serveur ni IA).
// Le même joueur, le même jour et le même jeu donnent toujours la même question ; deux joueurs n'ont pas les mêmes.
const seedFn = s => {
  let h = 1779033703 ^ s.length;
  for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; }
  return () => { h = Math.imul(h ^ h >>> 16, 2246822507); h = Math.imul(h ^ h >>> 13, 3266489909); return (h ^= h >>> 16) >>> 0; };
};
const rng = s => { let a = seedFn(s)(); return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const ri = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pick = (r, l) => l[Math.floor(r() * l.length)];
const T = s => s.split(",").map(x => x.split(":"));
export const cmp = v => String(v).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim().replace(/^(un|une|le|la|l|les) /, "");

const CAP = T("Burkina Faso:Ouagadougou,Mali:Bamako,Niger:Niamey,Sénégal:Dakar,Côte d’Ivoire:Yamoussoukro,Ghana:Accra,Togo:Lomé,Bénin:Porto-Novo,Nigeria:Abuja,Guinée:Conakry,Mauritanie:Nouakchott,Cameroun:Yaoundé,Tchad:N’Djamena,Gabon:Libreville,Congo:Brazzaville,Maroc:Rabat,Algérie:Alger,Tunisie:Tunis,Égypte:Le Caire,Kenya:Nairobi,Éthiopie:Addis-Abeba,Tanzanie:Dodoma,Afrique du Sud:Pretoria,Angola:Luanda,Madagascar:Antananarivo,Rwanda:Kigali,Ouganda:Kampala,Zambie:Lusaka,Gambie:Banjul,Cap-Vert:Praia,Canada:Ottawa,Australie:Canberra,Brésil:Brasilia,Argentine:Buenos Aires,Japon:Tokyo,Chine:Pékin/Beijing,Inde:New Delhi,Turquie:Ankara,Italie:Rome,Espagne:Madrid,Portugal:Lisbonne,Allemagne:Berlin,Suisse:Berne,Pays-Bas:Amsterdam,Belgique:Bruxelles,Norvège:Oslo,Russie:Moscou,Arabie saoudite:Riyad,Pérou:Lima,Colombie:Bogota,Nouvelle-Zélande:Wellington,Corée du Sud:Séoul,Thaïlande:Bangkok,Vietnam:Hanoï");
const CUR = T("Japon:yen,Russie:rouble,Chine:yuan/renminbi,Nigeria:naira,Ghana:cedi,Afrique du Sud:rand,Maroc:dirham,Corée du Sud:won,Brésil:real,Pologne:zloty,Éthiopie:birr,Inde:roupie");
const SYM = T("Au:or,Ag:argent,Fe:fer,Na:sodium,K:potassium,Pb:plomb,Cu:cuivre,Hg:mercure,Sn:étain,Zn:zinc,He:hélium,Ne:néon,W:tungstène");
const PLAN = ["Mercure","Vénus","Terre","Mars","Jupiter","Saturne","Uranus","Neptune"];
const IND = T("Ghana:1957,Guinée:1958,Kenya:1963,Algérie:1962,Zambie:1964,Gambie:1965,Angola:1975,Namibie:1990,Burundi:1962,Rwanda:1962,Ouganda:1962,Malawi:1964,Botswana:1966,Zimbabwe:1980,Mozambique:1975,Cap-Vert:1975");
const EVT = T("la première Coupe du monde de football:1930,les premiers Jeux olympiques modernes:1896,la chute du mur de Berlin:1989,le début de la Première Guerre mondiale:1914,la fin de la Seconde Guerre mondiale:1945,la Révolution française:1789,la déclaration d’indépendance des États-Unis:1776,l’arrivée de Christophe Colomb en Amérique:1492,l’inauguration de la tour Eiffel:1889,la libération de Nelson Mandela:1990,le premier pas de l’homme sur la Lune:1969");
const FACT = [["Quel est le plus long fleuve d’Afrique ?","Nil"],["Quel est le plus grand désert chaud du monde ?","Sahara"],["Quel est le plus haut sommet du monde ?","Everest"],["Quel est le plus grand océan ?","Pacifique"],["Quel est le continent le plus peuplé ?","Asie"],["Quel est le plus grand pays d’Afrique par la superficie ?","Algérie"],["Quel est le plus petit pays du monde ?","Vatican"],["Quel fleuve traverse Bamako ?","Niger"],["Quel fleuve traverse Paris ?","Seine"],["Quel est le plus grand lac d’Afrique ?","Victoria"],["Quel pays est le plus peuplé d’Afrique ?","Nigeria"],["Quel est le plus grand pays du monde par la superficie ?","Russie"],["Quelle mer sépare l’Europe de l’Afrique ?","Méditerranée"],["Quel est l’élément chimique le plus abondant dans l’univers ?","hydrogène"],["Combien d’os compte le corps humain adulte ? (en chiffres)","206"],["Combien de joueurs une équipe de basket a-t-elle sur le terrain ? (en chiffres)","5"]];
const RID = [["Je parle sans bouche et j’entends sans oreilles. Qui suis-je ?","écho"],["Plus je sèche, plus je deviens mouillé. Qui suis-je ?","serviette"],["Qu’est-ce qui monte et descend sans bouger ?","escalier"],["J’ai des villes mais pas de maisons, des fleuves mais pas d’eau. Qui suis-je ?","carte"],["Je suis plein de trous mais je retiens l’eau. Qui suis-je ?","éponge"],["Plus on en prend, plus on en laisse derrière soi. Quoi ?","pas"],["Je vole sans ailes et je pleure sans yeux. Qui suis-je ?","nuage"],["Je grandis quand on me nourrit et je meurs quand on me donne à boire. Qui suis-je ?","feu"],["J’ai des dents mais je ne mords pas. Qui suis-je ?","peigne/scie/engrenage"],["Plus il y en a, moins on voit. Quoi ?","obscurité/noir/nuit"],["Qu’est-ce qui vous appartient mais que les autres utilisent plus que vous ?","prénom/nom"],["Combien de fois peut-on soustraire 5 de 25 ? (en chiffres)","1/une fois/une"]];
const DAYS = ["lundi","mardi","mercredi","jeudi","vendredi","samedi","dimanche"];

const quiz = r => {
  const t = r(), [p, c] = pick(r, CAP);
  if (t < 0.4) return [`Quelle est la capitale de ce pays : ${p} ?`, c];
  if (t < 0.8) return [`De quel pays ${c.split("/")[0]} est-elle la capitale ?`, p];
  const [q, m] = pick(r, CUR);
  return [`Quelle est la monnaie de ce pays : ${q} ?`, m];
};
const MATHS = [
  r => { const a = ri(r,12,39), b = ri(r,12,29); return [`${a} × ${b} = ? (en chiffres)`, a*b]; },
  r => { const k = ri(r,5,60), p = pick(r,[15,25,35,45,65,75,85]); return [`${p} % de ${k*20} ? (en chiffres)`, p*k/5]; },
  r => { const a = ri(r,3,12), x = ri(r,5,30), b = ri(r,3,50); return [`Si ${a}x + ${b} = ${a*x+b}, combien vaut x ? (en chiffres)`, x]; },
  r => { const a = ri(r,2,9), d = ri(r,2,6), s = ri(r,1,3), t = [a]; for (let i = 0; i < 4; i++) t.push(t[i] + d + i*s); return [`Quel est le nombre suivant : ${t.join(", ")}, … ? (en chiffres)`, t[4] + d + 4*s]; },
  r => { const n = ri(r,13,40); return [`Racine carrée de ${n*n} ? (en chiffres)`, n]; },
  r => { const [b, e] = pick(r,[[2,ri(r,8,12)],[3,ri(r,4,7)],[5,ri(r,3,5)],[4,ri(r,4,6)]]); return [`Combien font ${b} puissance ${e} ? (en chiffres)`, b**e]; },
  r => { const n = ri(r,30,100); return [`Somme des entiers de 1 à ${n} ? (en chiffres)`, n*(n+1)/2]; },
  r => { const v = 6*ri(r,5,20), m = 10*ri(r,6,24); return [`Un véhicule roule à ${v} km/h. Quelle distance parcourt-il en ${Math.floor(m/60)} h ${m%60} min ? (en km, en chiffres)`, v*m/60]; },
  r => { const b = ri(r,7,19), q = ri(r,12,60), x = ri(r,1,b-1); return [`Quel est le reste de la division de ${b*q+x} par ${b} ? (en chiffres)`, x]; },
  r => { const xs = Array.from({length:4}, () => ri(r,10,90)), s = xs.reduce((a,b) => a+b, 0); let l = ri(r,10,90); l += (5 - (s+l) % 5) % 5; xs.push(l); return [`Moyenne de ${xs.join(", ")} ? (en chiffres)`, (s+l)/5]; }
];
const ENIG = [
  r => { const s = ri(r,6,14), k = ri(r,3,6); return [`Un père a ${k} fois l’âge de son fils. Dans ${(k-2)*s} ans, il aura 2 fois son âge. Quel âge a le fils aujourd’hui ? (en chiffres)`, s]; },
  r => { const n = ri(r,3,9), m = ri(r,20,200); return [`Si ${n} machines fabriquent ${n} objets en ${n} minutes, combien de minutes faut-il à ${m} machines pour fabriquer ${m} objets ? (en chiffres)`, n]; },
  r => { const n = ri(r,6,16); return [`${n} personnes se serrent toutes la main, une seule fois chacune. Combien y a-t-il de poignées de main ? (en chiffres)`, n*(n-1)/2]; },
  r => { const i = ri(r,0,6), o = ri(r,30,300); return [`Aujourd’hui nous sommes ${DAYS[i]}. Quel jour serons-nous dans ${o} jours ?`, DAYS[(i+o) % 7]]; },
  r => { const u = ri(r,3,5), d = ri(r,1,u-1), h = ri(r,12,40); return [`Un escargot monte de ${u} m le jour et redescend de ${d} m la nuit dans un puits de ${h} m. En combien de jours atteint-il le haut ? (en chiffres)`, Math.ceil((h-u)/(u-d)) + 1]; },
  r => { const c = ri(r,3,6); return [`Un tiroir contient en grand nombre des chaussettes de ${c} couleurs différentes. Combien faut-il en prendre au minimum, dans le noir, pour être sûr d’avoir 2 chaussettes de la même couleur ? (en chiffres)`, c + 1]; },
  r => { const a = ri(r,2,6), k = ri(r,2,4), t = [0,1,2,3].map(i => a * k**i); return [`Quel est le nombre suivant : ${t.join(", ")}, … ? (en chiffres)`, a * k**4]; },
  r => pick(r, RID)
];
const culture = r => {
  const t = r();
  if (t < 0.2) { const [s, n] = pick(r, SYM); return [`Quel est le symbole chimique de cet élément : ${n} ?`, s]; }
  if (t < 0.35) { const k = ri(r,0,7); return [`Quelle est la planète n°${k+1} en partant du Soleil ?`, PLAN[k]]; }
  if (t < 0.6) { const [p, y] = pick(r, IND); return [`En quelle année ce pays d’Afrique est-il devenu indépendant : ${p} ? (en chiffres)`, y]; }
  if (t < 0.75) { const [e, y] = pick(r, EVT); return [`En quelle année a eu lieu : ${e} ? (en chiffres)`, y]; }
  return pick(r, FACT);
};
const MAKE = {Quiz: quiz, Maths: r => pick(r, MATHS)(r), "Énigmes": r => pick(r, ENIG)(r), Culture: culture};

export function generate(c, seed, seen = []) {
  const make = MAKE[c];
  if (!make) return null;
  let out;
  for (let i = 0; i < 40; i++) {
    const r = rng(seed + "#" + i), [q, a] = make(r);
    out = {id: c[0] + seedFn(q)().toString(36), c, q, g: {a: String(a).split("/")}};
    if (!seen.includes(out.id)) break;
  }
  return out;
}
