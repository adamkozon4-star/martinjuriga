// Stránka /o-mne/ (Martin Juriga osobne). Spúšťa sa z koreňa repozitára:  node tools/o-mne.js
// Hlavička, pätička a kontakt sa berú z hypoteky-a-uvery/index.html, aby boli všade rovnaké.
// Fakty drž v súlade s pätičkou (NBS, IČO, MeruCompany) a s úvodnou sekciou #o-mne.
const fs = require('fs');

const SITE = 'https://martinjuriga.sk';
const SLUG = 'o-mne';
const URL = `${SITE}/${SLUG}/`;

const rd = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const wr = (f, s) => fs.writeFileSync(f, s.replace(/\n/g, '\r\n'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

const VALUES = [
  { t: 'Ľudsky', p: 'Žiadne cudzie slová a žiadny nátlak. Vysvetlím všetko tak, aby ste sa rozhodovali s istotou.', i: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>' },
  { t: 'Otvorene', p: 'Pod MeruCompany mám pod jednou strechou banky, poisťovne aj investičné spoločnosti. Porovnám skutočné možnosti, nie jednu ponuku.', i: '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/>' },
  { t: 'Hodnotovo', p: 'Neodporúčam to, na čom najviac zarobím, ale to, čo dáva zmysel vám. Rozhodnutie je vždy na vás.', i: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.3 6L12 16.4 6.6 19.4l1.3-6L3.4 9.3l6-.7z"/>' },
  { t: 'Dlhodobo', p: 'Po podpise nezmiznem. Minimálne raz ročne sa stretneme na servis a skontrolujeme, či plán stále sedí.', i: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.7"/><path d="M20 4v4.7h-4.7"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.3"/><path d="M4 20v-4.7h4.7"/>' },
];

const STATS = [
  { n: '0 €', s: 'platíte za moje služby' },
  { n: '3 – 4 h', s: 'si na vás vyhradím, bez zhonu' },
  { n: '1× ročne', s: 'servisné stretnutie' },
  { n: '4,8 ★', s: 'z 9 hodnotení na Google' },
];

const HELP = [
  ['Hypotéky a úvery', '/hypoteky-a-uvery/'],
  ['Refinancovanie', '/refinancovanie/'],
  ['Skrátenie úveru', '/skratenie-uveru/'],
  ['Strážca fixácie', '/strazca-fixacie/'],
  ['Investovanie', '/investovanie/'],
  ['Sporenie pre deti', '/sporenie-pre-deti/'],
  ['Dôchodok', '/dochodok/'],
  ['Životné poistenie', '/zivotne-poistenie/'],
  ['Majetkové poistenie', '/majetkove-poistenie/'],
  ['Finančný plán', '/financny-plan/'],
];

const OFFICE = [
  ['kancelaria-recepcia4', 'Recepcia kancelárie MeruCompany v Trstenej'],
  ['kancelaria-pracovisko', 'Pracovisko v kancelárii'],
  ['kancelaria-zasadacky', 'Zasadačka na stretnutia s klientmi'],
  ['kancelaria-salonik', 'Salónik na pokojný rozhovor'],
];

// recenzie doslovne z Google (rovnaký text ako v tools/referencie.js)
const QUOTES = [
  { name: 'Marek Žubor', img: 'marek.png', text: 'Ak hľadáte niekoho, kto robí finančné poradenstvo poctivo, ľudsky a na najvyššej profesionálnej úrovni, ste na správnom mieste. S jeho prácou som maximálne spokojný, všetko mi detailne vysvetlil a nastavil riešenia presne na mieru. Jednoznačne odporúčam.' },
  { name: 'Šimon Greštiak', img: 'simon.png', text: 'Spokojnosť, oceňujem Martinov pristup a rady. Je veľmi flexibilný a hlavne ľudský. Veľmi mi pomohol zorientovať sa vo financiách a naplánovať potrebné veci. Páči sa mi že počas stretnutí sa vieme pobaviť aj o bežnom živote. Odporúčam 👍' },
];

const BODY = `    <!-- ============ ÚVOD ============ -->
    <section class="svc-hero me-hero">
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <div class="svc-hero__copy">
          <ol class="crumbs reveal">
            <li><a href="/">Domov</a></li>
            <li aria-current="page">O mne</li>
          </ol>
          <h1 class="reveal"><span class="pill h1-kicker"><span class="pill__dot"></span>Medzibrodie nad Oravou · Trstená</span> Som Martin. <span class="me-hero__accent">Financie robím jednoducho.</span></h1>
          <p class="svc-hero__lead reveal">Som finančný sprostredkovateľ z Oravy. Pomáham ľuďom robiť rozumné rozhodnutia o peniazoch: hypotéka, poistenie, investovanie aj dôchodok. Jasne, férovo a dlhodobo.</p>
          <div class="hero__actions reveal">
            <a href="#kontakt" class="btn btn--primary">Dohodnúť stretnutie <span aria-hidden="true">→</span></a>
            <a href="tel:+421915448705" class="btn btn--outline">+421 915 448 705</a>
          </div>
          <ul class="hero__trust reveal">
            <li>${CHECK}Prvé stretnutie zdarma</li>
            <li>${CHECK}Osobne aj online</li>
            <li>${CHECK}Registrovaný v NBS</li>
          </ul>
        </div>
        <div class="me-hero__media reveal">
          <i class="me-hero__frame" aria-hidden="true"></i>
          <img class="me-hero__photo" src="/img/martin-ruky-1600.webp" srcset="/img/martin-ruky-800.webp 571w, /img/martin-ruky-1600.webp 1142w" sizes="(max-width: 900px) 86vw, 460px" width="1142" height="1600" alt="Martin Juriga, finančný sprostredkovateľ z Oravy" fetchpriority="high" />
          <div class="me-badge me-badge--free"><strong>0 €</strong><span>platíte za<br />moje služby</span></div>
          <div class="me-badge me-badge--nbs"><span class="pill__dot"></span><span>Register NBS<br /><strong>č. 277707</strong></span></div>
        </div>
      </div>
    </section>

    <!-- ============ PRÍBEH ============ -->
    <section class="section me-story" id="pribeh">
      <div class="container me-split">
        <figure class="me-split__media reveal">
          <img src="/img/martin-les.webp" width="800" height="1000" loading="lazy" alt="Martin Juriga v lese na Orave" />
          <figcaption>Doma na Orave</figcaption>
        </figure>
        <div class="me-split__copy">
          <span class="eyebrow reveal">Kto som</span>
          <h2 class="reveal">Pochádzam z Oravy.<br /><span class="text-muted">Tu aj pracujem.</span></h2>
          <p class="reveal">Pochádzam z Medzibrodia nad Oravou a moja kancelária je v Trstenej. Finančné služby poskytujem pod značkou <strong>MeruCompany, s.r.o.</strong>, ktorá má za sebou 13 rokov skúseností. S klientmi sa stretávam osobne na Orave, v Žiline aj v Bratislave, alebo online.</p>
          <p class="reveal">Veľa ľudí má vo financiách chaos: zmluvy, ktorým nerozumejú, a žiadny plán. Môj prístup je príjemný, ľudský, otvorený a hodnotový. Nechcem, aby ste o svojich financiách len vedeli. Chcem, aby ste im konečne začali <strong>chápať a rozumieť</strong>.</p>
          <blockquote class="me-quote reveal"><p>„Neodporúčam to, na čom najviac zarobím, ale to, čo dáva zmysel vám.“</p></blockquote>
          <img class="signature-img me-sign reveal" src="/img/podpis.webp" width="900" height="368" alt="Podpis Martina Jurigu" loading="lazy" />
        </div>
      </div>
    </section>

    <!-- ============ ČÍSLA ============ -->
    <section class="me-stats-wrap" aria-label="V číslach">
      <div class="container">
        <ul class="me-stats">
${STATS.map((x) => `          <li class="reveal"><strong>${x.n}</strong><span>${x.s}</span></li>`).join('\n')}
        </ul>
      </div>
    </section>

    <!-- ============ HODNOTY ============ -->
    <section class="section me-values" id="ako-pracujem">
      <div class="container">
        <div class="section-head section-head--center reveal">
          <span class="eyebrow">Ako pracujem</span>
          <h2>Štyri veci, na ktorých<br />si dávam záležať.</h2>
        </div>
        <div class="me-values__grid">
${VALUES.map((v, i) => `          <article class="me-value reveal">
            <span class="me-value__num">0${i + 1}</span>
            <svg class="me-value__icon" viewBox="0 0 24 24" aria-hidden="true">${v.i}</svg>
            <h3>${v.t}</h3>
            <p>${v.p}</p>
          </article>`).join('\n')}
        </div>
      </div>
    </section>

    <!-- ============ ODBORNOSŤ ============ -->
    <section class="section me-pro" id="odbornost">
      <div class="container me-split me-split--rev">
        <figure class="me-split__media me-split__media--wide reveal">
          <img src="/img/martin-prezentacia-1600.webp" srcset="/img/martin-prezentacia-800.webp 800w, /img/martin-prezentacia-1600.webp 1600w" sizes="(max-width: 900px) 92vw, 600px" width="1600" height="924" loading="lazy" alt="Martin Juriga prezentuje pred tabuľou MeruCompany" />
        </figure>
        <div class="me-split__copy">
          <span class="eyebrow reveal">Odbornosť</span>
          <h2 class="reveal">Registrovaný v NBS.<br /><span class="text-muted">Všetko podľa pravidiel.</span></h2>
          <ul class="me-facts reveal">
            <li>${CHECK}<span>Podriadený finančný agent zapísaný v registri Národnej banky Slovenska pod č. <strong>277707</strong></span></li>
            <li>${CHECK}<span>Sektory: poistenie a zaistenie, kapitálový trh, poskytovanie úverov, doplnkové a starobné dôchodkové sporenie</span></li>
            <li>${CHECK}<span>Odborná spôsobilosť na strednom stupni</span></li>
            <li>${CHECK}<span>Spolupracujem so spoločnosťou <strong>MeruCompany, s. r. o.</strong></span></li>
          </ul>
          <a class="link reveal" href="https://regfap.nbs.sk/" target="_blank" rel="noopener">Overiť v registri NBS <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>

    <!-- ============ S ČÍM POMÔŽEM ============ -->
    <section class="section me-help" id="s-cim-pomozem">
      <div class="container">
        <div class="me-help__panel reveal">
          <div>
            <span class="eyebrow">S čím vám pomôžem</span>
            <h2>Od hypotéky<br />po dôchodok.</h2>
            <p>Pri audite zmlúv sa pozrieme aj na staré produkty, pri ktorých sa často dá ročne ušetriť. Vyberte si, čo vás práve trápi.</p>
          </div>
          <ul class="me-help__list">
${HELP.map(([t, h]) => `            <li><a href="${h}">${t}<span aria-hidden="true">→</span></a></li>`).join('\n')}
          </ul>
        </div>
      </div>
    </section>

    <!-- ============ KANCELÁRIA ============ -->
    <section class="section me-office" id="kancelaria">
      <div class="container">
        <div class="section-head section-head--row reveal">
          <div>
            <span class="eyebrow">Kancelária</span>
            <h2>Príďte na kávu do Trstenej.</h2>
          </div>
          <p class="me-office__addr"><strong>Bernolákova 19/13, Trstená</strong><span>Kedykoľvek, po dohode · osobne aj online</span></p>
        </div>
        <div class="me-office__grid">
${OFFICE.map(([f, alt], i) => `          <figure class="me-office__item${i === 0 ? ' me-office__item--big' : ''} reveal"><img src="/img/${f}-${i === 0 ? '1600' : '800'}.webp" width="${i === 0 ? 1600 : 800}" height="${i === 0 ? 1200 : 600}" loading="lazy" alt="${esc(alt)}" /></figure>`).join('\n')}
        </div>
      </div>
    </section>

    <!-- ============ REFERENCIE ============ -->
    <section class="section me-reviews" id="referencie">
      <div class="container">
        <div class="section-head section-head--row reveal">
          <div>
            <span class="eyebrow">Referencie</span>
            <h2>Čo o mne hovoria klienti</h2>
          </div>
          <div class="rating rating--home">
            <strong class="rating__value">4,8</strong>
            <div><span class="rating__stars" aria-hidden="true">★★★★★</span><small>9 hodnotení na Google</small></div>
          </div>
        </div>
        <div class="me-reviews__grid">
${QUOTES.map((q) => `          <figure class="me-review reveal">
            <blockquote><p>„${esc(q.text)}“</p></blockquote>
            <figcaption><img src="/img/recenzie/${q.img}" alt="" width="40" height="40" loading="lazy" /><span><strong>${esc(q.name)}</strong><small>Recenzia na Google</small></span></figcaption>
          </figure>`).join('\n')}
        </div>
        <p class="reviews__more reveal"><a href="/referencie/" class="link">Všetky referencie <span aria-hidden="true">→</span></a></p>
      </div>
    </section>

`;

const TITLE = 'O mne | Martin Juriga, finančný sprostredkovateľ z Oravy';
const DESC = 'Som Martin Juriga z Medzibrodia nad Oravou, finančný sprostredkovateľ registrovaný v NBS. Hypotéky, poistenie, investovanie a dôchodok ľudsky a bez nátlaku. Kancelária v Trstenej.';
const LD = [
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Domov', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'O mne', item: URL },
    ],
  },
  {
    '@context': 'https://schema.org', '@type': 'AboutPage', url: URL, name: TITLE,
    mainEntity: {
      '@type': 'Person', name: 'Martin Juriga', jobTitle: 'Finančný sprostredkovateľ', url: URL,
      image: `${SITE}/img/martin-ruky-1600.webp`, telephone: '+421915448705', email: 'martin.juriga@merucompany.sk',
      worksFor: { '@type': 'Organization', name: 'MeruCompany, s. r. o.' },
      address: { '@type': 'PostalAddress', streetAddress: 'Bernolákova 19/13', addressLocality: 'Trstená', addressCountry: 'SK' },
      areaServed: ['Orava', 'Žilina', 'Bratislava'],
    },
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
  <meta property="og:type" content="profile" />
  <meta property="og:title" content="${esc(TITLE)}" />
  <meta property="og:description" content="${esc(DESC)}" />
  <meta property="og:url" content="${URL}" />
  <meta property="og:image" content="${SITE}/img/og.jpg" />
  <meta property="og:locale" content="sk_SK" />
${headTail}
${LD.map((x) => `  <script type="application/ld+json">\n  ${JSON.stringify(x)}\n  </script>`).join('\n')}
</head>
${top.replace(/<a href="\/o-mne\/">O mne<\/a>/g, '<a href="/o-mne/" aria-current="page">O mne</a>')}
  <main>
${BODY}${contactAndFoot}`;

fs.mkdirSync(SLUG, { recursive: true });
wr(`${SLUG}/index.html`, html);
console.log('postavené: /o-mne/');
