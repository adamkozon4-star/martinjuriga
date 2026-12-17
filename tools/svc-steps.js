// Sekcia „Ako to prebieha“ na podstránkach služieb v novom dizajne z úvodu:
// tmavá 3D doska (partial cesta z index.html), Martin „prevediem vás“ a scény stola nad každým krokom.
// Spustenie: node tools/svc-steps.js  (upraví HTML aj šablóny v tools/pages)
const fs = require('fs');
const path = require('path');
const h = require('./svc-scenes.js');
const ROOT = path.join(__dirname, '..');

const home = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const ROAD = home.match(/<!-- @partial:cesta -->[\s\S]*?<!-- \/@partial:cesta -->/)[0];
const homeScene = (n) => home.match(new RegExp(`<div class="step__media" aria-hidden="true"><div class="scene scene--step0${n}">[\\s\\S]*?<i class="scene__blinds"></i></div></div>`))[0];
const HOME = { 1: homeScene(1), 2: homeScene(2), 3: homeScene(3), 4: homeScene(4) };
const FACE = '\n          <div class="head-face" aria-hidden="true">\n            <div class="face"><img src="/img/martin-tvar.webp" alt="" width="400" height="400" loading="lazy" /></div>\n            <span class="face__label">prevediem vás</span>\n          </div>';

const P = { left: '58%', top: '3%', width: '50cqh', height: '94%', rotate: '8deg' }; // telefón vpravo
const PL = { left: '5%', top: '6%', width: '44%', height: '90%', rotate: '-6deg' }; // papier vľavo
const TB = { left: '50%', top: '6%', width: '62cqh', height: '88%', rotate: '5deg' }; // tablet vpravo
const scene = (items) => `<div class="step__media" aria-hidden="true"><div class="scene"><i class="scene__light"></i><div class="scene__stage">${items.join('')}</div><i class="scene__blinds"></i></div></div>`;

const STEPS = {
  'Porovnanie a prepočet': [h.paper(PL, 'PREPOČET', 'refinancovanie', h.rows([['Vaša banka', 90], ['Banka A', 72], ['Banka B', 62]])), h.calc({ left: '40%', top: '50%', rotate: '-9deg' }, '='), h.phone(P, 'Splátka', 'Porovnanie', ['viac bánk', 'aj poplatky'])],
  'Žiadosť v novej banke': [h.paper(PL, 'ŽIADOSŤ', 'nová banka', h.lines() + h.sign('podpis')), h.pen({ left: '28%', top: '86%', rotate: '-12deg' }), h.phone(P, 'Banka', 'Schvaľovanie', ['doklady', 'odhad', 'schválené'])],
  'Splatenie starého úveru': [h.paper(PL, 'PÔVODNÝ ÚVER', 'stará banka', h.lines([92, 76, 86, 60]) + h.stamp('splatené')), h.phone(P, 'Nová banka', 'Jedna splátka', ['prehľadne', 'bez starostí'])],
  'Porovnanie bánk': [h.paper(PL, 'POROVNANIE', 'hypotéka', h.rows([['Banka A', 86], ['Banka B', 70], ['Banka C', 56]])), h.lens({ left: '34%', top: '14%', rotate: '-28deg' }), h.phone(P, 'Ponuky', 'Viac bánk', ['sadzba', 'fixácia'])],
  'Žiadosť a doklady': [h.paper({ left: '12%', top: '2%', width: '42%', height: '88%', rotate: '6deg' }, '', '', '', true), h.paper(PL, 'DOKLADY', 'k žiadosti', h.rows([['Príjem', 80], ['Nehnuteľnosť', 64], ['Odhad', 48]])), h.pen({ left: '30%', top: '86%', rotate: '-12deg' }), h.sticky({ left: '60%', top: '14%', width: '30cqh', height: '30cqh', rotate: '7deg' }, 'Pomôžem', 's dokladmi')],
  'Prepočet možností': [h.paper(PL, 'PREPOČET', 'možnosti', h.rows([['Mimoriadna splátka', 70], ['Kratšia doba', 56], ['Nižší úrok', 44]])), h.calc({ left: '42%', top: '48%', rotate: '-9deg' }, '÷'), h.phone(P, 'Úver', 'Možnosti', ['skôr splatené', 'menej úrokov'])],
  'Výber cesty': [h.paper({ left: '5%', top: '10%', width: '40%', height: '86%', rotate: '-5deg' }, 'PLÁN', 'splácania', h.cal(25)), h.sticky({ left: '48%', top: '8%', width: '30cqh', height: '30cqh', rotate: '-6deg' }, 'Kratšia doba'), h.sticky({ left: '68%', top: '44%', width: '30cqh', height: '30cqh', rotate: '8deg' }, 'Nižšia splátka')],
  'Vybavenie v banke': [h.paper(PL, 'DODATOK', 'k úveru', h.lines() + h.sign('podpis')), h.pen({ left: '28%', top: '86%', rotate: '-12deg' }), h.phone(P, 'Banka', 'Vybavené', ['nový plán', 'kratšia doba'])],
  'Ciele a riziko': [h.paper(PL, 'CIELE', 'investovanie', h.rows([['Dôchodok', 80], ['Deti', 60], ['Rezerva', 44]])), h.sticky({ left: '48%', top: '12%', width: '30cqh', height: '30cqh', rotate: '-6deg' }, 'Riziko?', 'koľko znesiete'), h.coins(66, 48)],
  'Návrh investovania': [h.coins(4, 14), h.calc({ left: '14%', top: '46%', rotate: '-12deg' }, '%'), h.tabletBars(TB, 'Návrh', 'Portfólio', [30, 46, 64, 88], ['dnes', 'o 20 rokov'])],
  'Kontrola súčasného stavu': [h.paper({ left: '12%', top: '2%', width: '42%', height: '88%', rotate: '6deg' }, '', '', '', true), h.paper(PL, 'VÝPIS', 'II. a III. pilier', h.lines() + h.stamp('kontrola')), h.lens({ left: '36%', top: '14%', rotate: '-28deg' }), h.sticky({ left: '68%', top: '16%', width: '28cqh', height: '28cqh', rotate: '7deg' }, 'Poplatky?')],
  'Dôchodkový plán': [h.cup({ left: '3%', top: '8%' }), h.coins(10, 56), h.tabletBars(TB, 'Dôchodok', 'Plán', [24, 40, 62, 90], ['dnes', 'dôchodok'])],
  'Ocenenie majetku': [h.paper(PL, 'PÔDORYS', 'rodinný dom', h.plan + h.sign('hodnota majetku')), h.keys({ left: '46%', top: '12%', rotate: '-14deg' }), h.calc({ left: '66%', top: '40%', rotate: '9deg' }, '€')],
  'Porovnanie ponúk': [h.paper(PL, 'PONUKY', 'poistenie', h.rows([['Poisťovňa A', 80], ['Poisťovňa B', 66], ['Poisťovňa C', 52]])), h.lens({ left: '34%', top: '14%', rotate: '-28deg' }), h.shield({ left: '66%', top: '30%', rotate: '8deg' })],
  'Analýza rizík': [h.paper(PL, 'RIZIKÁ', 'čo poistiť', h.rows([['Príjem', 80], ['Vážna choroba', 64], ['Úraz', 50]])), h.lens({ left: '34%', top: '14%', rotate: '-28deg' }), h.sticky({ left: '68%', top: '16%', width: '28cqh', height: '28cqh', rotate: '7deg' }, 'Rodina', 'na prvom mieste')],
  'Návrh a porovnanie': [h.paper(PL, 'NÁVRH', 'životné poistenie', h.rows([['Poisťovňa A', 78], ['Poisťovňa B', 64], ['Poisťovňa C', 50]])), h.shield({ left: '42%', top: '34%', rotate: '-6deg' }), h.phone(P, 'Krytie', 'Porovnanie', ['cena', 'plnenie'])],
  'Cieľ a suma': [h.paper(PL, 'CIEĽ', 'pre dieťa', h.rows([['Štúdium', 76], ['Prvé bývanie', 56], ['Štart', 40]])), h.calc({ left: '42%', top: '48%', rotate: '-9deg' }, '+'), h.sticky({ left: '66%', top: '12%', width: '30cqh', height: '30cqh', rotate: '7deg' }, 'Koľko', 'mesačne?')],
  'Výber riešenia': [h.coins(4, 14, 4), h.tabletChips(TB, 'Riešenie', 'Pre dieťa', ['sporenie', 'investovanie', 'poistenie'])],
};

const pick = (i, title) => {
  if (title === 'Stretnutie') return HOME[1];
  if (title === 'Podpis a pravidelný servis') return HOME[4];
  if (title === 'Analýza cieľov a potrieb') return HOME[2];
  if (title === 'Plán na mieru') return HOME[3];
  if (STEPS[title]) return scene(STEPS[title]);
  throw new Error('Chýba scéna pre krok: ' + title);
};

const PAGES = ['refinancovanie', 'hypoteky-a-uvery', 'skratenie-uveru', 'investovanie', 'dochodok', 'financny-plan', 'majetkove-poistenie', 'zivotne-poistenie', 'sporenie-pre-deti'];
for (const page of PAGES) {
  for (const file of [path.join(ROOT, page, 'index.html'), path.join(ROOT, 'tools', 'pages', `${page}.html`)]) {
    if (!fs.existsSync(file)) continue;
    let s = fs.readFileSync(file, 'utf8');
    const sec = s.match(/<section class="section" id="postup">[\s\S]*?<\/section>/);
    if (!sec) { console.log('bez sekcie postup:', file); continue; }
    let t = sec[0];
    // 1) nová doska
    t = t.replace(/(\s*<!-- 3D cesta krokov[^>]*-->)?\s*<div class="road" aria-hidden="true">[\s\S]*?(?=\s*<ol class="steps">)/, () => '\n\n' + ROAD);
    // 2) Martin „prevediem vás“
    if (!t.includes('head-face')) t = t.replace(/(<span class="script-accent">[^<]*<\/span>)/, '$1' + FACE);
    // 3) scény nad krokmi
    let i = 0;
    t = t.replace(/<li class="step reveal">\s*(?:<div class="step__media"[\s\S]*?<\/div><\/div>\s*)?(<span class="step__num">\d+<\/span>\s*<h3>([^<]+)<\/h3>)/g, (m, rest, title) => {
      i++;
      return `<li class="step reveal">\n            ${pick(i, title)}\n            ${rest}`;
    });
    s = s.replace(sec[0], () => t);
    fs.writeFileSync(file, s);
    console.log(page, path.basename(path.dirname(file)) === 'pages' ? '(šablóna)' : '', 'krokov:', i);
  }
}
