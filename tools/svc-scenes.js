// Ilustrácie kariet na podstránkach služieb: „zábery stola“ namiesto sklenených ikon.
// Spustenie: node tools/svc-scenes.js  (prepíše .svc-card__media v HTML aj v tools/pages)
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');

let gid = 0;
const st = (o) => Object.entries(o).map(([k, v]) => `${k}:${v}`).join(';');

// ---- predmety na stole ----
const paper = (pos, head, small, body = '', back = false) =>
  back
    ? `<span class="sc-paper sc-paper--back" style="${st(pos)}"></span>`
    : `<span class="sc-paper" style="${st(pos)}"><p class="sc-paper__head">${head}<small>${small}</small></p>${body}</span>`;
const rows = (items) => `<ul class="sc-rows">${items.map(([t, w]) => `<li><span>${t}</span><b style="--w:${w}%"></b></li>`).join('')}</ul>`;
const lines = (ws = [94, 80, 90, 62, 86, 70]) => `<span class="sc-lines">${ws.map((w) => `<i style="width:${w}%"></i>`).join('')}</span>`;
const cal = (on = 23) => `<span class="sc-cal__grid">${Array.from({ length: 28 }, (_, i) => (i === on ? '<i class="on"></i>' : '<i></i>')).join('')}</span>`;
const plan = '<svg class="sc-plan" viewBox="0 0 120 84"><g fill="none" stroke="#2b3550" stroke-opacity=".7" stroke-width="1.6"><path d="M4 4H116V80H4Z"/><path d="M52 4V34M52 46V80M4 44H40M64 44H116M84 44V80"/><path d="M40 44A12 12 0 0 1 52 34M52 46A12 12 0 0 1 64 44" stroke-width="1" stroke-dasharray="2 2"/></g><g fill="#2b3550" fill-opacity=".1"><rect x="12" y="12" width="26" height="16"/><rect x="62" y="12" width="40" height="20"/><rect x="92" y="54" width="16" height="18"/></g></svg>';
const sign = (t) => `<p class="sc-sign">${t}</p>`;
const stamp = (t) => `<p class="sc-stamp">${t}</p>`;
const chips = (cs) => cs.map((c, i) => `<p class="sc-chip"${i === cs.length - 1 && cs.length > 2 ? ' style="opacity:.7"' : ''}>${c}</p>`).join('');
const phone = (pos, label, big, cs = []) =>
  `<span class="sc-phone" style="${st(pos)}"><span class="sc-screen"><p class="sc-label">${label}</p><p class="sc-big">${big}</p>${chips(cs)}</span></span>`;
const tabletBars = (pos, label, big, bars, axis) =>
  `<span class="sc-tablet" style="${st(pos)}"><span class="sc-screen sc-screen--tab"><p class="sc-label">${label}</p><p class="sc-big">${big}</p><span class="sc-bars">${bars.map((h) => `<i style="height:${h}%"></i>`).join('')}</span><p class="sc-axis"><span>${axis[0]}</span><span>${axis[1]}</span></p></span></span>`;
const tabletChips = (pos, label, big, cs) =>
  `<span class="sc-tablet" style="${st(pos)}"><span class="sc-screen sc-screen--tab"><p class="sc-label">${label}</p><p class="sc-big">${big}</p>${chips(cs)}</span></span>`;
const coin = (pos) => `<span class="sc-coin" style="${st({ width: '17cqh', height: '17cqh', ...pos })}">€</span>`;
const coins = (x, y, n = 3) => Array.from({ length: n }, (_, i) => coin({ left: `${x + i * 5}%`, top: `${y + (i % 2) * 7}%` })).join('');
const calc = (pos, t = '=') => `<span class="sc-calc" style="${st({ width: '30cqh', height: '46cqh', ...pos })}"><b>${t}</b><i></i></span>`;
const pen = (pos) => `<i class="sc-pen" style="${st({ width: '42cqh', ...pos })}"></i>`;
const sticky = (pos, t, small = '') => `<span class="sc-sticky" style="${st({ width: '25cqh', height: '25cqh', ...pos })}">${t}${small ? `<small>${small}</small>` : ''}</span>`;
const keys = (pos) => `<span class="sc-keys" style="${st(pos)}"><span class="sc-ring"></span><span class="sc-key" style="rotate:24deg"></span><span class="sc-key" style="rotate:58deg;width:22cqh"></span><span class="sc-tag"><i></i></span></span>`;
const cup = (pos) => `<span class="sc-cup" style="${st({ width: '40cqh', height: '40cqh', ...pos })}"></span>`;
const lens = (pos) => `<span class="sc-lens" style="${st({ width: '34cqh', height: '34cqh', ...pos })}"></span>`;
const shield = (pos) => {
  const id = `scSv${++gid}`;
  return `<svg class="sc-shield" style="${st({ width: '30cqh', height: '36cqh', ...pos })}" viewBox="0 0 100 120"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbe3c8"/><stop offset=".35" stop-color="#f0b47c"/><stop offset=".75" stop-color="#d98f4f"/><stop offset="1" stop-color="#8b5222"/></linearGradient></defs><path d="M50 4L92 18V56C92 86 72 104 50 116C28 104 8 86 8 56V18Z" fill="url(#${id})" stroke="#fff3e0" stroke-opacity=".6" stroke-width="2"/><path d="M50 14L82 25V56C82 79 67 94 50 104Z" fill="#fff" fill-opacity=".14" stroke="none"/><path d="M32 60L45 73L70 44" fill="none" stroke="#4a2a10" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};

// ---- typické polohy ----
const L = { left: '4%', top: '8%', width: '42%', height: '88%', rotate: '-6deg' }; // papier vľavo
const LB = { left: '9%', top: '4%', width: '40%', height: '86%', rotate: '5deg' }; // zadný papier
const R = { left: '63%', top: '4%', width: '42cqh', height: '92%', rotate: '7deg' }; // telefón vpravo
const T = { left: '54%', top: '6%', width: '64cqh', height: '86%', rotate: '5deg' }; // tablet vpravo

const S = {
  refinancovanie: {
    'Blíži sa koniec fixácie': [cup({ left: '2%', top: '6%' }), paper({ left: '22%', top: '14%', width: '38%', height: '82%', rotate: '-6deg' }, 'FIXÁCIA', 'koniec o 3 mesiace', cal(23)), phone(R, 'Sadzba', 'Nová ponuka', ['vaša banka', 'iné banky']), sticky({ left: '4%', top: '62%', rotate: '-9deg' }, 'Porovnať', 'pred koncom')],
    'Chcete nižšiu splátku': [paper(L, 'SPLÁTKA', 'prepočet', rows([['Dnes', 90], ['Iná banka', 70], ['Dlhšia doba', 58]])), calc({ left: '38%', top: '48%', rotate: '-9deg' }, '−'), tabletBars(T, 'Splátka', 'Nižšia', [92, 74, 58], ['dnes', 'po zmene'])],
    'Máte viac úverov naraz': [paper({ left: '20%', top: '2%', width: '36%', height: '80%', rotate: '9deg' }, '', '', '', true), paper(LB, '', '', '', true), paper(L, 'KONSOLIDÁCIA', 'jeden úver', rows([['Spotrebný úver', 70], ['Kreditná karta', 46], ['Kontokorent', 34]])), phone(R, 'Po spojení', 'Jedna splátka', ['prehľadne', 'jedna banka'])],
    'Potrebujete peniaze navyše': [paper(L, 'PÔDORYS', 'rekonštrukcia', plan + sign('navýšenie úveru')), keys({ left: '45%', top: '12%', rotate: '-14deg' }), coins(52, 48), sticky({ left: '72%', top: '10%', rotate: '8deg' }, 'Nová kuchyňa', 'zariadenie')],
    'Zmenila sa vaša situácia': [paper(L, 'ÚVER', 'nové podmienky', rows([['Príjem', 80], ['Rodina', 64], ['Spoludlžník', 40]])), pen({ left: '30%', top: '86%', rotate: '-12deg' }), phone(R, 'Úver', 'Na mieru', ['podľa toho, ako žijete', 'nová splátka'])],
  },
  'hypoteky-a-uvery': {
    'Kúpa bytu alebo domu': [paper(L, 'PÔDORYS', '3-izbový byt', plan + sign('list vlastníctva')), keys({ left: '44%', top: '12%', rotate: '-14deg' }), phone(R, 'Hypotéka', 'Vlastné bývanie', ['odhad', 'LTV do 80 %', 'viac bánk'])],
    'Výstavba domu': [paper(L, 'ROZPOČET', 'stavba domu', rows([['Pozemok', 90], ['Hrubá stavba', 72], ['Strecha', 48], ['Interiér', 30]])), pen({ left: '28%', top: '86%', rotate: '-14deg' }), sticky({ left: '48%', top: '8%', rotate: '6deg' }, 'Čerpanie', 'po etapách'), tabletBars({ ...T, left: '60%' }, 'Stavba', 'Etapy', [30, 54, 76, 92], ['začiatok', 'kolaudácia'])],
    'Rekonštrukcia': [paper(L, 'ROZPOČET', 'rekonštrukcia', rows([['Kúpeľňa', 70], ['Okná', 52], ['Zateplenie', 86]])), calc({ left: '40%', top: '46%', rotate: '-9deg' }, '+'), coins(56, 10), sticky({ left: '74%', top: '52%', rotate: '9deg' }, 'Bez stresu', 'krok za krokom')],
    'Refinancovanie': [cup({ left: '3%', top: '8%' }), paper({ left: '24%', top: '16%', width: '36%', height: '80%', rotate: '-6deg' }, 'FIXÁCIA', 'koniec', cal(20)), tabletBars({ left: '58%', top: '6%', width: '62cqh', height: '86%', rotate: '5deg' }, 'Splátka', 'Nová ponuka', [92, 74, 58], ['vaša banka', 'iné'])],
    'Skrátenie úveru': [paper(L, 'ÚVER', 'doba splácania', rows([['30 rokov', 92], ['20 rokov', 64], ['15 rokov', 48]])), calc({ left: '38%', top: '48%', rotate: '-9deg' }, '÷'), tabletBars(T, 'Doba', 'Kratšia', [92, 48], ['30 rokov', '15 rokov'])],
  },
  'skratenie-uveru': {
    'Mimoriadne splátky': [paper(L, 'ÚVER', 'mimoriadna splátka', rows([['Istina', 70], ['Úrok', 40], ['Doba', 56]])), coins(40, 50), phone(R, 'Splátka', 'Mimoriadna', ['nižšia istina', 'kratšia doba'])],
    'Kratšia doba splácania': [cup({ left: '2%', top: '6%' }), calc({ left: '18%', top: '42%', rotate: '-12deg' }, '15'), tabletBars({ left: '44%', top: '6%', width: '64cqh', height: '86%', rotate: '4deg' }, 'Doba splácania', 'Kratšia', [92, 64, 48], ['dnes', 'po zmene'])],
    'Nižší úrok, rovnaká splátka': [paper(L, 'PREPOČET', 'refinancovanie', rows([['Úrok', 44], ['Splátka', 76], ['Doba', 52]])), calc({ left: '38%', top: '46%', rotate: '-9deg' }, '='), phone(R, 'Splátka', 'Rovnaká', ['nižší úrok', 'skôr splatené'])],
    'Spojenie viacerých úverov': [paper({ left: '20%', top: '2%', width: '36%', height: '80%', rotate: '9deg' }, '', '', '', true), paper(LB, '', '', '', true), paper(L, 'SPOJENIE', 'úverov', rows([['Hypotéka', 86], ['Spotrebný úver', 50], ['Kreditka', 30]])), phone(R, 'Po spojení', 'Jeden úver', ['jedna splátka', 'prehľad'])],
    'Plán podľa vašich cieľov': [paper({ left: '6%', top: '12%', width: '38%', height: '84%', rotate: '-5deg' }, 'PLÁN', 'splácania', cal(25)), pen({ left: '30%', top: '86%', rotate: '-12deg' }), sticky({ left: '48%', top: '10%', rotate: '7deg' }, 'Cieľ', 'bez dlhu skôr'), coins(66, 46)],
  },
  investovanie: {
    'Pravidelné investovanie': [paper({ left: '6%', top: '12%', width: '38%', height: '84%', rotate: '-5deg' }, 'VKLADY', 'každý mesiac', cal(6)), coin({ left: '40%', top: '8%' }), phone(R, 'Portfólio', 'Pravidelne', ['každý mesiac', 'dlhodobo', 'bez stresu'])],
    'Jednorazová investícia': [paper(L, 'ZMLUVA', 'jednorazový vklad', lines() + sign('podpis')), coins(42, 50, 4), sticky({ left: '70%', top: '10%', rotate: '8deg' }, 'Rozložiť', 'riziko'), pen({ left: '52%', top: '86%', rotate: '-8deg' })],
    'Investovanie pre deti': [paper(L, 'PRE DIEŤA', 'sporenie', rows([['Štúdium', 76], ['Prvé bývanie', 54], ['Štart', 40]])), sticky({ left: '42%', top: '54%', rotate: '-8deg' }, 'Od malička'), phone(R, 'Sporenie', 'Pre deti', ['pravidelne', 'od narodenia'])],
    'Investovanie na dôchodok': [cup({ left: '2%', top: '6%' }), paper({ left: '20%', top: '16%', width: '34%', height: '80%', rotate: '-6deg' }, 'DÔCHODOK', 'plán', lines([90, 70, 84, 60])), tabletBars({ left: '54%', top: '6%', width: '64cqh', height: '86%', rotate: '5deg' }, 'Dlhodobo', 'Na dôchodok', [26, 42, 62, 90], ['dnes', 'dôchodok'])],
    'Kontrola súčasných investícií': [paper(LB, '', '', '', true), paper(L, 'VÝPIS', 'investície', lines() + stamp('kontrola')), lens({ left: '32%', top: '14%', rotate: '-28deg' }), sticky({ left: '66%', top: '14%', rotate: '7deg' }, 'Poplatky?', 'výkonnosť')],
  },
  dochodok: {
    'II. pilier': [paper(L, 'VÝPIS', 'II. pilier', lines([92, 76, 88, 60])), tabletChips(T, 'II. pilier', 'Stratégia', ['fondy', 'poplatky', 'výkonnosť'])],
    'III. pilier': [paper(L, 'ZMLUVA', 'III. pilier', rows([['Váš príspevok', 70], ['Zamestnávateľ', 52], ['Daňový odpočet', 34]])), coins(42, 46), pen({ left: '30%', top: '86%', rotate: '-12deg' }), sticky({ left: '70%', top: '10%', rotate: '8deg' }, 'Príspevok', 'zamestnávateľa')],
    'Investovanie na dôchodok': [cup({ left: '2%', top: '6%' }), coins(22, 52), tabletBars({ left: '46%', top: '6%', width: '64cqh', height: '86%', rotate: '4deg' }, 'Vlastná rezerva', 'Na dôchodok', [24, 40, 62, 90], ['dnes', 'dôchodok'])],
    'Odhad budúceho dôchodku': [paper(L, 'ODHAD', 'dôchodok', rows([['Štát', 60], ['II. pilier', 40], ['III. pilier', 30], ['Úspory', 46]])), calc({ left: '40%', top: '46%', rotate: '-9deg' }, '?'), cup({ left: '66%', top: '8%' })],
    'Kontrola súčasných zmlúv': [paper({ left: '20%', top: '2%', width: '36%', height: '80%', rotate: '9deg' }, '', '', '', true), paper(LB, '', '', '', true), paper(L, 'ZMLUVY', 'dôchodok', lines() + stamp('kontrola')), lens({ left: '34%', top: '16%', rotate: '-28deg' }), sticky({ left: '70%', top: '50%', rotate: '9deg' }, 'Čo platíte?')],
  },
  'financny-plan': {
    'Analýza zmlúv': [paper({ left: '20%', top: '2%', width: '36%', height: '80%', rotate: '9deg' }, '', '', '', true), paper(LB, '', '', '', true), paper(L, 'ZMLUVY', 'prehľad', rows([['Poistenie', 70], ['Úvery', 52], ['Sporenie', 40]])), lens({ left: '36%', top: '14%', rotate: '-28deg' }), stamp('analýza').replace('class="sc-stamp"', 'class="sc-stamp" style="left:70%;top:20%;right:auto;color:#f0b47c;border-color:rgba(240,180,124,.8)"')],
    'Rezerva a rozpočet': [paper(L, 'ROZPOČET', 'mesiac', rows([['Príjmy', 90], ['Výdavky', 66], ['Rezerva', 36]])), calc({ left: '40%', top: '46%', rotate: '-9deg' }, '+'), coins(62, 12), sticky({ left: '76%', top: '54%', rotate: '8deg' }, 'Rezerva', '3–6 mesiacov')],
    'Vaše ciele': [paper(L, 'CIELE', 'na 10 rokov', lines([90, 72, 84, 58]) + sign('podpis')), sticky({ left: '46%', top: '8%', rotate: '-6deg' }, 'Bývanie'), sticky({ left: '68%', top: '14%', rotate: '7deg' }, 'Deti'), sticky({ left: '56%', top: '56%', rotate: '-3deg' }, 'Dôchodok'), pen({ left: '30%', top: '86%', rotate: '-12deg' })],
    'Ochrana príjmu a rodiny': [paper(L, 'POISTENIE', 'rodina', rows([['Príjem', 80], ['Rodina', 66], ['Bývanie', 52]])), shield({ left: '44%', top: '30%', rotate: '-6deg' }), sticky({ left: '72%', top: '10%', rotate: '8deg' }, 'Keď sa niečo stane')],
    'Dôchodok a dlhodobé investovanie': [coin({ left: '4%', top: '10%' }), coin({ left: '10%', top: '20%' }), calc({ left: '18%', top: '44%', rotate: '-12deg' }, '%'), tabletBars({ left: '46%', top: '6%', width: '64cqh', height: '86%', rotate: '4deg' }, 'Dlhodobo', 'Plán', [26, 42, 64, 90], ['dnes', 'dôchodok'])],
  },
  'majetkove-poistenie': {
    'Poistenie nehnuteľnosti': [paper(L, 'PÔDORYS', 'rodinný dom', plan + sign('poistná suma')), keys({ left: '44%', top: '12%', rotate: '-14deg' }), shield({ left: '64%', top: '26%', rotate: '8deg' })],
    'Poistenie domácnosti': [paper(L, 'DOMÁCNOSŤ', 'zoznam vecí', rows([['Nábytok', 76], ['Elektronika', 58], ['Cennosti', 36]])), keys({ left: '46%', top: '50%', rotate: '-20deg' }), phone(R, 'Domácnosť', 'Poistené', ['krádež', 'voda', 'požiar'])],
    'Zodpovednosť v bežnom živote': [cup({ left: '2%', top: '8%' }), sticky({ left: '28%', top: '50%', rotate: '-8deg' }, 'Vytopili ste suseda?'), phone({ ...R, left: '58%' }, 'Zodpovednosť', 'Škoda iným', ['byt', 'šport', 'zvieratá'])],
    'Živelné riziká': [paper(L, 'RIZIKÁ', 'živly', rows([['Povodeň', 70], ['Víchrica', 56], ['Krupobitie', 44]])), shield({ left: '42%', top: '34%', rotate: '-8deg' }), tabletChips({ ...T, left: '60%' }, 'Krytie', 'Živly', ['povodeň', 'víchrica', 'požiar'])],
    'Kontrola súčasnej zmluvy': [paper(LB, '', '', '', true), paper(L, 'POISTNÁ ZMLUVA', 'poistná suma', lines() + stamp('kontrola')), lens({ left: '32%', top: '14%', rotate: '-28deg' }), calc({ left: '66%', top: '40%', rotate: '9deg' }, '='), sticky({ left: '68%', top: '4%', rotate: '6deg' }, 'Podpoistenie?')],
  },
  'zivotne-poistenie': {
    'Zabezpečenie rodiny': [paper(L, 'ŽIVOTNÉ POISTENIE', 'rodina', rows([['Príjem', 82], ['Hypotéka', 64], ['Deti', 48]])), shield({ left: '46%', top: '30%', rotate: '-6deg' }), sticky({ left: '72%', top: '8%', rotate: '8deg' }, 'Rodina', 'bez starostí')],
    'Vážne choroby a invalidita': [paper(L, 'KRYTIE', 'zmluva', lines([92, 78, 88, 64, 82])), pen({ left: '30%', top: '86%', rotate: '-12deg' }), phone(R, 'Krytie', 'Vážne choroby', ['invalidita', 'diagnózy', 'výplata'])],
    'Úraz a práceneschopnosť': [cup({ left: '2%', top: '6%' }), paper({ left: '24%', top: '14%', width: '36%', height: '82%', rotate: '-6deg' }, 'PN', 'práceneschopnosť', cal(9)), sticky({ left: '64%', top: '12%', rotate: '7deg' }, 'Denná dávka'), shield({ left: '70%', top: '46%', rotate: '9deg' })],
    'Poistenie k hypotéke': [paper(L, 'HYPOTÉKA', 'poistenie úveru', plan + sign('poistenie schopnosti splácať')), keys({ left: '44%', top: '12%', rotate: '-14deg' }), shield({ left: '64%', top: '28%', rotate: '8deg' })],
    'Kontrola súčasnej zmluvy': [paper(LB, '', '', '', true), paper(L, 'ZMLUVA', 'životné poistenie', lines() + stamp('kontrola')), lens({ left: '32%', top: '14%', rotate: '-28deg' }), sticky({ left: '66%', top: '12%', rotate: '7deg' }, 'Neplatíte', 'za zbytočné?'), pen({ left: '50%', top: '86%', rotate: '-8deg' })],
  },
  'sporenie-pre-deti': {
    'Pravidelné sporenie od narodenia': [paper({ left: '6%', top: '12%', width: '38%', height: '84%', rotate: '-5deg' }, 'SPORENIE', 'každý mesiac', cal(2)), coin({ left: '40%', top: '8%' }), phone(R, 'Sporenie', 'Od narodenia', ['každý mesiac', 'dlhodobo'])],
    'Peniaze na štúdium': [paper(L, 'ŠTÚDIUM', 'cieľ', rows([['Školné', 70], ['Bývanie', 56], ['Knihy', 30]])), sticky({ left: '46%', top: '8%', rotate: '-6deg' }, 'Vysoká škola'), coins(52, 52), pen({ left: '28%', top: '86%', rotate: '-12deg' })],
    'Na prvé bývanie': [paper(L, 'PÔDORYS', 'prvý byt', plan + sign('vlastné zdroje')), keys({ left: '44%', top: '12%', rotate: '-14deg' }), coins(60, 50)],
    'Príspevok od starých rodičov': [paper(L, 'PRÍSPEVOK', 'od starých rodičov', lines([90, 72, 84, 60]) + sign('s láskou')), sticky({ left: '46%', top: '10%', rotate: '-6deg' }, 'Od babky', 'a dedka'), coins(58, 48, 4)],
    'Úrazové poistenie detí': [paper(L, 'ÚRAZOVÉ POISTENIE', 'dieťa', rows([['Úraz', 70], ['Nemocnica', 52], ['Trvalé následky', 40]])), shield({ left: '46%', top: '30%', rotate: '-6deg' }), sticky({ left: '72%', top: '10%', rotate: '8deg' }, 'Šport', 'aj škola')],
  },
};

const scene = (items) =>
  `<div class="svc-card__media svc-card__media--scene" aria-hidden="true"><span class="scene"><i class="scene__light"></i><span class="scene__stage">${items.join('')}</span><i class="scene__blinds"></i></span></div>`;

module.exports = { paper, rows, lines, cal, plan, sign, stamp, chips, phone, tabletBars, tabletChips, coin, coins, calc, pen, sticky, keys, cup, lens, shield, L, LB, R, T };

if (require.main === module) {
let total = 0;
for (const [page, cards] of Object.entries(S)) {
  for (const file of [path.join(ROOT, page, 'index.html'), path.join(ROOT, 'tools', 'pages', `${page}.html`)]) {
    if (!fs.existsSync(file)) continue;
    let s = fs.readFileSync(file, 'utf8');
    let n = 0;
    s = s.replace(/<div class="svc-card__media(?: svc-card__media--scene)?"[^>]*>[\s\S]*?<\/(?:svg|span)><\/div>(\s*<h3>)([^<]+)(<\/h3>)/g, (m, a, title, b) => {
      if (!cards[title]) return m;
      n++;
      return scene(cards[title]) + a + title + b;
    });
    if (n !== Object.keys(cards).length) console.log('POZOR', file, n);
    fs.writeFileSync(file, s);
    total += n;
  }
}
console.log('scén:', total);
}
