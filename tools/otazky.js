// Stránka /otazky/ (všetky časté otázky na jednom mieste). Spúšťa sa z koreňa repozitára:  node tools/otazky.js
// Odpovede sa NEPÍŠU tu: berú sa doslovne z FAQPage dát jednotlivých stránok (úvod + služby),
// takže keď sa odpoveď zmení na stránke služby, stačí tento skript spustiť znova.
// Hlavička, pätička a kontakt sa berú z hypoteky-a-uvery/index.html.
const fs = require('fs');

const SITE = 'https://martinjuriga.sk';
const SLUG = 'otazky';
const URL = `${SITE}/${SLUG}/`;

const rd = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const wr = (f, s) => fs.writeFileSync(f, s.replace(/\n/g, '\r\n'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function faqOf(page) {
  const s = rd(page === '' ? 'index.html' : `${page}/index.html`);
  for (const m of s.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      const j = JSON.parse(m[1]);
      if (j['@type'] === 'FAQPage') return j.mainEntity.map((q) => ({ q: q.name, a: q.acceptedAnswer.text }));
    } catch (e) { /* iné LD */ }
  }
  throw new Error(`FAQPage chýba: ${page || 'úvod'}`);
}

// pick: [stránka, otázka, (nepovinne) nové znenie otázky]
const pick = (page, q, rename) => {
  const hit = faqOf(page).find((x) => x.q === q);
  if (!hit) throw new Error(`Otázka nenájdená: ${page} / ${q}`);
  return { q: rename || hit.q, a: hit.a };
};

const GROUPS = [
  {
    id: 'spolupraca', title: 'Spolupráca so mnou', icon: '<path d="M8 11l3 3 5-6"/><circle cx="12" cy="12" r="9"/>',
    items: faqOf(''), more: ['O mne', '/o-mne/'],
  },
  {
    id: 'hypoteky', title: 'Hypotéky a úvery', icon: '<path d="M4 11l8-6 8 6"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
    items: [
      pick('hypoteky-a-uvery', 'Koľko vlastných peňazí potrebujem?'),
      pick('hypoteky-a-uvery', 'Koľko si môžem požičať?'),
      pick('hypoteky-a-uvery', 'Ako dlho trvá vybavenie hypotéky?'),
      pick('hypoteky-a-uvery', 'Banka mi hypotéku zamietla. Môžete pomôcť?'),
      pick('hypoteky-a-uvery', 'Môžem dostať hypotéku, ak podnikám?'),
      pick('hypoteky-a-uvery', 'Potrebujem znalecký posudok?'),
      pick('hypotekarna-kalkulacka', 'Prečo mi banka môže schváliť inú sumu?'),
    ],
    more: ['Hypotéky a úvery', '/hypoteky-a-uvery/'],
  },
  {
    id: 'fixacia', title: 'Fixácia a refinancovanie', icon: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4v4.7h-4.7"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 20v-4.7h4.7"/>',
    items: [
      pick('refinancovanie', 'Kedy mám začať riešiť koniec fixácie?'),
      pick('strazca-fixacie', 'Kde zistím, kedy mi končí fixácia?'),
      pick('strazca-fixacie', 'Prečo riešiť koniec fixácie vopred?'),
      pick('refinancovanie', 'Zaplatím poplatok za predčasné splatenie?'),
      pick('refinancovanie', 'Oplatí sa mi refinancovanie?'),
      pick('refinancovanie', 'Môžem pri refinancovaní úver navýšiť?'),
      pick('refinancovanie', 'Dá sa refinancovať aj spotrebný úver?'),
      pick('skratenie-uveru', 'Oplatí sa skrátiť úver, alebo radšej investovať?'),
      pick('skratenie-uveru', 'Koľko ušetrím, ak úver skrátim?'),
    ],
    more: ['Refinancovanie', '/refinancovanie/'],
  },
  {
    id: 'investovanie', title: 'Investovanie a sporenie', icon: '<path d="M4 19h16"/><path d="M7 15l4-4 3 3 5-6"/><path d="M15 8h4v4"/>',
    items: [
      pick('investovanie', 'Koľko zaplatím za vaše služby?', 'Platím niečo za investovanie?'),
      pick('investovanie', 'S akou sumou môžem začať?'),
      pick('investovanie', 'Môžem o peniaze prísť?'),
      pick('investovanie', 'Aký výnos môžem čakať?'),
      pick('investovanie', 'Mám najprv vytvoriť rezervu, alebo investovať?'),
      pick('investovanie', 'Je lepšie investovať pravidelne alebo jednorazovo?'),
      pick('sporenie-pre-deti', 'Kedy je najlepšie začať?', 'Kedy začať sporiť pre dieťa?'),
      pick('sporenie-pre-deti', 'Koľko mám pre dieťa odkladať mesačne?'),
      pick('sporenie-pre-deti', 'Môžu prispievať aj starí rodičia?'),
    ],
    more: ['Investovanie', '/investovanie/'],
  },
  {
    id: 'dochodok', title: 'Dôchodok', icon: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    items: [
      pick('dochodok', 'Mám zostať v II. pilieri?'),
      pick('dochodok', 'Oplatí sa III. pilier?'),
      pick('dochodok', 'Môžem zmeniť fond alebo spoločnosť v II. pilieri?'),
      pick('dochodok', 'Koľko budem mať na dôchodku?'),
      pick('dochodok', 'Čo sa stane s peniazmi v II. pilieri, ak zomriem?'),
      pick('dochodok', 'Môžem si z III. piliera vybrať peniaze skôr?'),
    ],
    more: ['Dôchodok', '/dochodok/'],
  },
  {
    id: 'poistenie', title: 'Poistenie', icon: '<path d="M12 3l7 3v6c0 4.5-3 7.6-7 9-4-1.4-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    items: [
      pick('zivotne-poistenie', 'Koľko zaplatím za vaše služby?', 'Platím niečo za poistenie?'),
      pick('zivotne-poistenie', 'Koľko stojí životné poistenie?'),
      pick('zivotne-poistenie', 'Mám poistenie k úveru z banky. Stačí to?'),
      pick('zivotne-poistenie', 'Aký je rozdiel medzi rizikovým a investičným životným poistením?'),
      pick('zivotne-poistenie', 'Môžem sa poistiť, ak mám zdravotné problémy?'),
      pick('majetkove-poistenie', 'Aký je rozdiel medzi poistením nehnuteľnosti a domácnosti?'),
      pick('majetkove-poistenie', 'Čo je podpoistenie?'),
      pick('majetkove-poistenie', 'Banka chce poistenie k hypotéke. Môžem si vybrať poisťovňu?'),
      pick('zivotne-poistenie', 'Čo robiť pri poistnej udalosti?'),
    ],
    more: ['Životné poistenie', '/zivotne-poistenie/'],
  },
  {
    id: 'plan', title: 'Finančný plán a audit zmlúv', icon: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    items: [
      pick('financny-plan', 'Čo všetko plán obsahuje?'),
      pick('financny-plan', 'Je finančný plán len pre ľudí s vysokým príjmom?'),
      pick('financny-plan', 'Ako dlho trvá príprava plánu?'),
      pick('financny-plan', 'Pozriete sa aj na zmluvy, ktoré mám inde?'),
      pick('financny-plan', 'Musím zrušiť zmluvy, ktoré už mám?'),
      pick('financny-plan', 'Ako často treba plán aktualizovať?'),
    ],
    more: ['Finančný plán', '/financny-plan/'],
  },
];

const TOTAL = GROUPS.reduce((n, g) => n + g.items.length, 0);

const BODY = `    <!-- ============ ÚVOD ============ -->
    <section class="svc-hero qa-hero">
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="container">
        <div class="qa-hero__copy">
          <ol class="crumbs reveal">
            <li><a href="/">Domov</a></li>
            <li aria-current="page">Časté otázky</li>
          </ol>
          <h1 class="reveal"><span class="pill h1-kicker"><span class="pill__dot"></span>${TOTAL} odpovedí na jednom mieste</span> Časté otázky <span class="qa-hero__accent">a moje odpovede.</span></h1>
          <p class="svc-hero__lead reveal">Hypotéky, fixácia, investovanie, dôchodok aj poistenie. Napíšte, čo vás zaujíma, alebo si vyberte tému. A ak tu odpoveď nenájdete, opýtajte sa ma priamo.</p>
          <label class="qa-search reveal">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg>
            <span class="qa-search__label">Hľadať v otázkach</span>
            <input type="search" id="qa-q" placeholder="Napr. fixácia, II. pilier, posudok…" autocomplete="off" />
          </label>
          <nav class="qa-chips reveal" aria-label="Témy otázok">
${GROUPS.map((g) => `            <a href="#${g.id}">${g.title}<span>${g.items.length}</span></a>`).join('\n')}
          </nav>
        </div>
      </div>
    </section>

    <!-- ============ OTÁZKY ============ -->
    <section class="section qa">
      <div class="container qa__inner">
        <div class="qa__groups">
${GROUPS.map((g) => `          <section class="qa-group" id="${g.id}" aria-labelledby="${g.id}-h">
            <header class="qa-group__head reveal">
              <svg class="qa-group__icon" viewBox="0 0 24 24" aria-hidden="true">${g.icon}</svg>
              <h2 id="${g.id}-h">${g.title}</h2>
              <a class="link qa-group__more" href="${g.more[1]}">${g.more[0]} <span aria-hidden="true">→</span></a>
            </header>
            <div class="faq__list">
${g.items.map((x) => `              <details class="faq__item reveal">
                <summary>${esc(x.q)}<span class="faq__icon"></span></summary>
                <p>${esc(x.a)}</p>
              </details>`).join('\n')}
            </div>
          </section>`).join('\n')}
          <p class="qa-empty" id="qa-empty" hidden>Na toto som tu odpoveď nenašiel. <a href="#kontakt" class="link">Opýtajte sa ma priamo →</a></p>
        </div>

        <aside class="qa-aside reveal">
          <div class="qa-aside__card">
            <img src="/img/martin-ruky-800.webp" width="571" height="800" loading="lazy" alt="Martin Juriga" />
            <div class="qa-aside__body">
              <strong>Nenašli ste odpoveď?</strong>
              <p>Napíšte alebo zavolajte. Odpoviem vám osobne, zvyčajne ešte v ten deň.</p>
              <a href="#kontakt" class="btn btn--primary">Opýtať sa Martina <span aria-hidden="true">→</span></a>
              <a href="tel:+421915448705" class="qa-aside__tel">+421 915 448 705</a>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <script>
    (() => {
      const input = document.getElementById('qa-q');
      const empty = document.getElementById('qa-empty');
      const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g, '');
      const groups = [...document.querySelectorAll('.qa-group')];
      input.addEventListener('input', () => {
        const q = norm(input.value.trim());
        // slovenčina skloňuje: porovnávame začiatok slova (fixácia nájde aj fixácie)
        const words = q.split(/\\s+/).filter(Boolean).map((w) => (w.length > 5 ? w.slice(0, Math.max(4, w.length - 2)) : w));
        let shown = 0;
        groups.forEach((g) => {
          let n = 0;
          g.querySelectorAll('.faq__item').forEach((d) => {
            const t = norm(d.textContent);
            const hit = !q || words.every((w) => t.includes(w));
            d.hidden = !hit;
            if (hit) n++;
            d.open = !!q && hit && n <= 3;
          });
          g.hidden = n === 0;
          shown += n;
        });
        empty.hidden = shown > 0;
      });
    })();
    </script>

`;

const TITLE = 'Časté otázky | Hypotéky, poistenie, investovanie | Martin Juriga';
const DESC = `${TOTAL} odpovedí na časté otázky o hypotékach, fixácii, refinancovaní, investovaní, dôchodku a poistení. Martin Juriga, finančný sprostredkovateľ z Oravy.`;
const LD = [
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Domov', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Časté otázky', item: URL },
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: GROUPS.flatMap((g) => g.items).map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } })),
  },
];

const shell = rd('hypoteky-a-uvery/index.html');
const headTail = shell.slice(shell.indexOf('\n  <link rel="preconnect"'), shell.indexOf('\n  <script type="application/ld+json">'));
const top = shell.slice(shell.indexOf('<body'), shell.indexOf('\n  <main>')).replace(/ aria-current="page"/g, '');
const contactAndFoot = shell.slice(shell.indexOf('    <!-- ============ KONTAKT'));

const html = `<!doctype html>
<html lang="sk">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${TITLE}</title>
  <meta name="description" content="${esc(DESC)}" />
  <link rel="canonical" href="${URL}" />
  <meta name="theme-color" content="#fbf8f5" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" href="/img/favicon-96.png" type="image/png" sizes="96x96" />
  <link rel="icon" href="/img/favicon-192.png" type="image/png" sizes="192x192" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="apple-touch-icon" href="/img/apple-touch-icon.png" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(TITLE)}" />
  <meta property="og:description" content="${esc(DESC)}" />
  <meta property="og:url" content="${URL}" />
  <meta property="og:image" content="${SITE}/img/og.jpg" />
  <meta property="og:locale" content="sk_SK" />
${headTail}
${LD.map((x) => `  <script type="application/ld+json">\n  ${JSON.stringify(x)}\n  </script>`).join('\n')}
</head>
${top.replace(/<a href="\/otazky\/">Otázky<\/a>/g, '<a href="/otazky/" aria-current="page">Otázky</a>')}
  <main>
${BODY}${contactAndFoot}`;

fs.mkdirSync(SLUG, { recursive: true });
wr(`${SLUG}/index.html`, html);
console.log(`postavené: /otazky/ (${TOTAL} otázok)`);
