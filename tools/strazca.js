// Stránka /strazca-fixacie/: klient zadá koniec fixácie, uvidí, ako sa môže zmeniť splátka,
// a nechá kontakt. Martin dostane e-mail s dátumom a ozve sa 3 mesiace pred koncom fixácie.
// Spúšťa sa z koreňa repozitára:  node tools/strazca.js
// Výpočet a odoslanie sú v main.js (blok „strážca fixácie“), tu je len HTML stránky.
const fs = require('fs');

const SITE = 'https://martinjuriga.sk';
const SLUG = 'strazca-fixacie';
const URL = `${SITE}/${SLUG}/`;
const TITLE = 'Strážca fixácie: pripomenieme koniec fixácie hypotéky | Martin Juriga';
const DESC = 'Zadajte, kedy vám končí fixácia hypotéky. Uvidíte, ako sa môže zmeniť splátka, a 3 mesiace vopred sa vám ozvem s porovnaním ponúk z viacerých bánk. Zadarmo, Orava a Žilina.';

const rd = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const wr = (f, s) => fs.writeFileSync(f, s.replace(/\n/g, '\r\n'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const MONTHS = ['január', 'február', 'marec', 'apríl', 'máj', 'jún', 'júl', 'august', 'september', 'október', 'november', 'december'];
const YEARS = [2026, 2027, 2028, 2029, 2030, 2031];

const FAQ = [
  ['Prečo riešiť koniec fixácie vopred?', 'Banka vám pred koncom fixácie pošle novú ponuku úroku. Ak ju nepodpíšete ani neodmietnete, väčšinou sa uplatní automaticky a nemusí byť najvýhodnejšia. Na konci fixácie môžete bez poplatku zmeniť banku, vybaviť to však trvá niekoľko týždňov. Preto je dobré začať aspoň dva až tri mesiace vopred.'],
  ['Kde zistím, kedy mi končí fixácia?', 'V úverovej zmluve, v internet bankingu pri detaile úveru alebo vo výpise z úverového účtu. Stačí mesiac a rok, ostatné doriešime spolu.'],
  ['Čo presne urobíte, keď sa mi ozvete?', 'Zistím aktuálne ponuky z viacerých bánk a porovnám ich s ponukou vašej banky. Keď sa oplatí prejsť, vybavím refinancovanie od žiadosti až po splatenie pôvodného úveru. Keď je najlepšia ponuka vašej banky, poviem vám to.'],
  ['Koľko to stojí?', 'Nič. Pripomenutie, porovnanie aj vybavenie sú pre vás zadarmo. Odmenu mi vypláca banka, s ktorou úver uzatvoríte.'],
  ['Čo ak mi fixácia končí už o pár týždňov?', 'Ozvite sa hneď, ideálne telefonicky na +421 915 448 705. Aj s krátkym časom sa dá porovnať ponuky a rozhodnúť sa.'],
];

const range = (id, label, min, max, step, value) => `            <label class="range">
              <span class="range__top"><span>${label}</span><output id="fx-o-${id}"></output></span>
              <input type="range" id="fx-${id}" min="${min}" max="${max}" step="${step}" value="${value}" />
            </label>`;

const BODY = `    <!-- ============ ÚVOD ============ -->
    <section class="svc-hero svc-hero--calc svc-hero--tool">
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="container">
        <div class="svc-hero__copy">
          <ol class="crumbs reveal">
            <li><a href="/">Domov</a></li>
            <li><a href="/hypoteky-a-uvery/">Hypotéky a úvery</a></li>
            <li aria-current="page">Strážca fixácie</li>
          </ol>
          <h1 class="reveal"><span class="pill h1-kicker"><span class="pill__dot"></span>Hypotéky · Orava a Žilina</span> Strážca fixácie</h1>
          <p class="svc-hero__lead reveal">Zadajte, kedy vám končí fixácia. Uvidíte, ako sa môže zmeniť splátka, a 3 mesiace vopred sa vám ozvem s porovnaním ponúk z viacerých bánk.</p>
        </div>
      </div>
    </section>

    <!-- ============ STRÁŽCA ============ -->
    <section class="section mcalc-section" id="strazca">
      <div class="container calc">
        <div class="calc__panel reveal" id="fixguard">
          <div class="calc__controls">
            <div class="fx-date">
              <span class="profiles__label">Fixácia mi končí</span>
              <div class="fx-date__row">
                <select id="fx-month" aria-label="Mesiac konca fixácie">
${MONTHS.map((m, i) => `                  <option value="${i + 1}"${i === 5 ? ' selected' : ''}>${m}</option>`).join('\n')}
                </select>
                <select id="fx-year" aria-label="Rok konca fixácie">
${YEARS.map((y) => `                  <option value="${y}"${y === 2027 ? ' selected' : ''}>${y}</option>`).join('\n')}
                </select>
              </div>
            </div>
${range('balance', 'Zostatok úveru', 10000, 300000, 1000, 100000)}
${range('rate', 'Váš súčasný úrok', 0.5, 6, 0.1, 1.5)}
${range('new', 'Úrok po fixácii (odhad)', 1, 8, 0.1, 3.9)}
${range('left', 'Zostávajúca splatnosť', 3, 30, 1, 25)}
          </div>

          <div class="calc__result">
            <div aria-live="polite">
              <span class="calc__label" id="fx-label">Splátka sa môže zmeniť o</span>
              <strong class="calc__total" id="fx-total">–</strong>
              <div class="calc__legend" id="fx-legend"></div>
            </div>
            <form class="fx-inline" id="strazit" novalidate>
              <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true" aria-label="Nevypĺňajte" />
              <p class="fx-inline__when" id="fx-when">Ozvem sa 3 mesiace pred koncom fixácie.</p>
              <div class="fx-inline__row">
                <input type="text" name="meno" required autocomplete="name" placeholder="Meno" aria-label="Meno" />
                <input type="tel" name="telefon" required autocomplete="tel" placeholder="Telefón" aria-label="Telefón" />
              </div>
              <label class="consent"><input type="checkbox" name="suhlas" required /> <span>Súhlasím so <a href="/ochrana-osobnych-udajov.html" class="link" target="_blank">spracovaním osobných údajov</a> za účelom pripomenutia konca fixácie.</span></label>
              <button type="submit" class="btn btn--primary btn--block">Strážiť moju fixáciu <span aria-hidden="true">→</span></button>
              <p class="form__status" role="status" aria-live="polite"></p>
            </form>
            <small class="calc__note">Orientačný výpočet anuitnej splátky. Skutočný úrok po fixácii určí banka, nejde o ponuku úveru.</small>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ AKO TO FUNGUJE ============ -->
    <section class="section">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow">Ako to funguje</span>
          <h2>Vy zadáte dátum,<br />ja ustriehnem zvyšok.</h2>
        </div>
        <div class="svc-grid">
          <article class="svc-card svc-card--plain reveal">
            <h3>1. Zadáte koniec fixácie</h3>
            <p>Stačí mesiac, rok a kontakt. Údaje o úvere sú len na výpočet, nemusia byť presné.</p>
          </article>
          <article class="svc-card svc-card--plain reveal">
            <h3>2. Ozvem sa 3 mesiace vopred</h3>
            <p>Zavolám vám, keď je ešte dosť času porovnať ponuky a prípadne zmeniť banku bez poplatku.</p>
          </article>
          <article class="svc-card svc-card--plain reveal">
            <h3>3. Vyberiete si najlepšiu ponuku</h3>
            <p>Porovnám ponuky viacerých bánk s ponukou tej vašej. Ak sa oplatí prejsť, vybavím celé refinancovanie.</p>
          </article>
        </div>
        <p class="svc-read reveal">Podrobne: <a href="/blog/koniec-fixacie-hypoteky/">Končí vám fixácia? Čo robiť krok za krokom <span aria-hidden="true">→</span></a> · <a href="/refinancovanie/">Refinancovanie <span aria-hidden="true">→</span></a> · <a href="/hypotekarna-kalkulacka/">Hypotekárna kalkulačka <span aria-hidden="true">→</span></a></p>
      </div>
    </section>

    <!-- ============ FAQ ============ -->
    <section class="section" id="faq">
      <div class="container faq">
        <div class="section-head reveal">
          <span class="eyebrow">Časté otázky</span>
          <h2>Otázky o konci fixácie</h2>
          <span class="script-accent">rád odpoviem</span>
          <p class="text-muted">Nenašli ste odpoveď? <a href="#kontakt" class="link">Napíšte mi.</a></p>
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
    '@context': 'https://schema.org', '@type': 'WebApplication', name: 'Strážca fixácie', url: URL,
    applicationCategory: 'FinanceApplication', operatingSystem: 'Web', inLanguage: 'sk', description: DESC,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
    provider: { '@type': 'FinancialService', name: 'Martin Juriga – finančné plánovanie', url: `${SITE}/`, telephone: '+421915448705' },
  },
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Domov', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Hypotéky a úvery', item: `${SITE}/hypoteky-a-uvery/` },
      { '@type': 'ListItem', position: 3, name: 'Strážca fixácie', item: URL },
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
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
