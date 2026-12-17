// Stránka /hypotekarna-kalkulacka/: splátka, koľko si môžem požičať, refinancovanie.
// Spúšťa sa z koreňa repozitára:  node tools/kalkulacka.js
// Výpočty sú v main.js (blok „hypotekárna kalkulačka“), tu je len HTML stránky.
// Hlavička, kontakt a pätička sa berú z hotovej podstránky hypoteky-a-uvery/index.html.
const fs = require('fs');

const SITE = 'https://martinjuriga.sk';
const SLUG = 'hypotekarna-kalkulacka';
const URL = `${SITE}/${SLUG}/`;
const TITLE = 'Hypotekárna kalkulačka: splátka a koľko si požičať | Martin Juriga';
const DESC = 'Vypočítajte si mesačnú splátku hypotéky, koľko vám banka požičia podľa pravidiel NBS a koľko ušetríte refinancovaním na konci fixácie. Presný prepočet vo viacerých bankách zdarma.';

const rd = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const wr = (f, s) => fs.writeFileSync(f, s.replace(/\n/g, '\r\n'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const FAQ = [
  ['Ako presne počíta kalkulačka, koľko si môžem požičať?', 'Používa dve pravidlá Národnej banky Slovenska. Celkový dlh môže byť najviac 8-násobok ročného čistého príjmu (DTI). Splátky všetkých úverov musia byť zvládnuteľné aj pri úroku vyššom o 2 percentuálne body a po odpočítaní životného minima vám musí zostať rezerva (DSTI). Kalkulačka ukáže nižšiu z týchto dvoch súm.'],
  ['Prečo mi banka môže schváliť inú sumu?', 'Každá banka posudzuje príjem a výdavky trochu inak, napríklad príjem zo živnosti, zo zahraničia či rodičovský príspevok. Rozhoduje aj vek, splatnosť a hodnota nehnuteľnosti zo znaleckého posudku. Kalkulačka je orientačná, presnú sumu vám prepočítam vo viacerých bankách.'],
  ['Aký úrok mám zadať?', 'Ak už máte ponuku z banky, zadajte jej úrok. Ak nie, nechajte predvolenú hodnotu ako orientačnú. Úroky sa menia a závisia aj od dĺžky fixácie a od toho, či si v banke vezmete účet či poistenie.'],
  ['Kedy sa oplatí refinancovať?', 'Najčastejšie na konci fixácie, keď môžete prejsť do inej banky bez poplatku. Kalkulačka ukáže rozdiel v splátke pri novom úroku. Oplatí sa začať to riešiť aspoň dva až tri mesiace pred koncom fixácie.'],
  ['Koľko stojí presný prepočet?', 'Nič. Prepočet vo viacerých bankách aj prvé stretnutie sú pre vás zadarmo. Odmenu mi vypláca banka, s ktorou úver uzatvoríte.'],
];

const range = (id, label, min, max, step, value) => `            <label class="range">
              <span class="range__top"><span>${label}</span><output id="mc-o-${id}"></output></span>
              <input type="range" id="mc-${id}" min="${min}" max="${max}" step="${step}" value="${value}" />
            </label>`;

const BODY = `    <!-- ============ ÚVOD ============ -->
    <section class="svc-hero svc-hero--calc svc-hero--tool">
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="container">
        <div class="svc-hero__copy">
          <ol class="crumbs reveal">
            <li><a href="/">Domov</a></li>
            <li><a href="/hypoteky-a-uvery/">Hypotéky a úvery</a></li>
            <li aria-current="page">Hypotekárna kalkulačka</li>
          </ol>
          <h1 class="reveal"><span class="pill h1-kicker"><span class="pill__dot"></span>Hypotéky · Orava a Žilina</span> Hypotekárna kalkulačka</h1>
          <p class="svc-hero__lead reveal">Vypočítajte si mesačnú splátku, koľko vám banka približne požičia a koľko ušetríte refinancovaním. Keď budete chcieť presné čísla, prepočítam vám ich vo viacerých bankách naraz, zadarmo.</p>
        </div>
      </div>
    </section>

    <!-- ============ KALKULAČKA ============ -->
    <section class="section mcalc-section" id="kalkulacka">
      <div class="container calc">
        <div class="calc__panel reveal" id="mcalc">
          <div class="calc__controls">
            <div class="profiles">
              <span class="profiles__label">Čo chcete vypočítať</span>
              <div class="profiles__row" role="tablist" aria-label="Typ výpočtu">
                <button type="button" class="profile is-active" role="tab" aria-selected="true" data-mode="splatka">Splátka<small>hypotéky</small></button>
                <button type="button" class="profile" role="tab" aria-selected="false" data-mode="limit">Koľko si<small>požičať</small></button>
                <button type="button" class="profile" role="tab" aria-selected="false" data-mode="refi">Refinan&shy;covanie<small>koniec fixácie</small></button>
              </div>
            </div>

            <div class="mcalc__mode" data-mode="splatka">
${range('amount', 'Výška úveru', 10000, 400000, 1000, 150000)}
${range('rate', 'Úroková sadzba', 1, 8, 0.1, 3.9)}
${range('years', 'Splatnosť', 5, 30, 1, 30)}
            </div>

            <div class="mcalc__mode" data-mode="limit" hidden>
              <div class="mcalc__seg" role="radiogroup" aria-label="Počet žiadateľov">
                <span class="profiles__label">Žiadate</span>
                <button type="button" class="mcalc__chip" role="radio" aria-checked="false" data-adults="1">sám / sama</button>
                <button type="button" class="mcalc__chip is-active" role="radio" aria-checked="true" data-adults="2">dvaja</button>
              </div>
${range('income', 'Čistý mesačný príjem domácnosti', 500, 8000, 50, 2400)}
${range('kids', 'Počet detí', 0, 5, 1, 0)}
${range('debt', 'Splátky iných úverov mesačne', 0, 1500, 10, 0)}
${range('age', 'Vek staršieho žiadateľa', 18, 60, 1, 32)}
            </div>

            <div class="mcalc__mode" data-mode="refi" hidden>
${range('balance', 'Zostatok úveru', 10000, 300000, 1000, 100000)}
${range('old', 'Úrok po konci fixácie (ponuka banky)', 1, 8, 0.1, 4.6)}
${range('new', 'Nový úrok v inej banke', 1, 8, 0.1, 3.7)}
${range('left', 'Zostávajúca splatnosť', 3, 30, 1, 22)}
            </div>
          </div>

          <div class="calc__result" aria-live="polite">
            <span class="calc__label" id="mc-label">Mesačná splátka</span>
            <strong class="calc__total" id="mc-total">–</strong>
            <div class="calc__legend" id="mc-legend"></div>
            <a href="#kontakt" class="btn btn--primary btn--block" id="mc-cta">Chcem presný prepočet v bankách <span aria-hidden="true">→</span></a>
            <small class="calc__note" id="mc-note">Orientačný výpočet. Konečné podmienky určuje banka po posúdení žiadosti, nejde o ponuku úveru.</small>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ AKO POČÍTAME ============ -->
    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow">Ako to funguje</span>
          <h2>Tri pravidlá, podľa ktorých<br />banka požičiava.</h2>
        </div>
        <div class="svc-grid">
          <article class="svc-card svc-card--plain reveal">
            <h3>DTI: celkový dlh</h3>
            <p>Všetky vaše úvery spolu môžu byť najviac 8-násobok ročného čistého príjmu. Pri úvere, ktorý presahuje do dôchodku, banky limit znižujú.</p>
          </article>
          <article class="svc-card svc-card--plain reveal">
            <h3>DSTI: mesačné splátky</h3>
            <p>Splátky musia byť zvládnuteľné aj pri vyššom úroku. Banka odpočíta životné minimum domácnosti a z rozdielu môže na splátky ísť najviac 60 %.</p>
          </article>
          <article class="svc-card svc-card--plain reveal">
            <h3>LTV: vlastné zdroje</h3>
            <p>Banky bežne požičajú do 80 % hodnoty nehnuteľnosti, v obmedzenom počte prípadov do 90 %. Zvyšok pokryjete z úspor alebo iným zabezpečením.</p>
          </article>
        </div>
        <p class="svc-read reveal">Podrobne: <a href="/blog/kolko-si-mozem-pozicat-hypoteka/">Koľko si môžem požičať na hypotéku? <span aria-hidden="true">→</span></a> · <a href="/blog/koniec-fixacie-hypoteky/">Končí vám fixácia? <span aria-hidden="true">→</span></a> · <a href="/refinancovanie/">Refinancovanie <span aria-hidden="true">→</span></a> · <a href="/strazca-fixacie/">Strážca fixácie <span aria-hidden="true">→</span></a></p>
      </div>
    </section>

    <!-- ============ FAQ ============ -->
    <section class="section" id="faq">
      <div class="container faq">
        <div class="section-head reveal">
          <span class="eyebrow">Časté otázky</span>
          <h2>Otázky ku kalkulačke</h2>
          <span class="script-accent">rád odpoviem</span>
          <p class="text-muted">Chcete presné čísla? <a href="#kontakt" class="link">Napíšte mi.</a></p>
          <img class="faq__photo" src="/img/martin-ruky-800.webp" srcset="/img/martin-ruky-800.webp 800w, /img/martin-ruky-1600.webp 1600w" sizes="320px" width="1142" height="1600" loading="lazy" alt="Usmiaty Martin Juriga" />
        </div>
        <div class="faq__list">
${FAQ.map(([q, a], i) => `          <details class="faq__item reveal"${i ? '' : ' open'}>
            <summary>${q}<span class="faq__icon"></span></summary>
            <p>${a}</p>
          </details>`).join('\n')}
        </div>
      </div>
    </section>

`;

const LD = [
  {
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Hypotekárna kalkulačka', url: URL,
    applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'sk', description: DESC,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    provider: { '@type': 'FinancialService', name: 'Martin Juriga – finančné plánovanie', url: `${SITE}/`, telephone: '+421915448705' },
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Domov', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Hypotéky a úvery', item: `${SITE}/hypoteky-a-uvery/` },
      { '@type': 'ListItem', position: 3, name: 'Hypotekárna kalkulačka', item: URL },
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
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
${top}
  <main>
${BODY}${contactAndFoot}`;

fs.mkdirSync(SLUG, { recursive: true });
wr(`${SLUG}/index.html`, html);
console.log('postavené:', SLUG);
