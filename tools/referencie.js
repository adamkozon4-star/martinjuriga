// Stránka /referencie/ a ukážka recenzií na úvode (sekcia #referencie v index.html).
// Spúšťa sa z koreňa repozitára:  node tools/referencie.js
// Recenzie sú prepísané z Google profilu (Martin Juriga, Trstená). Pri novej recenzii ju doplň do REVIEWS
// a uprav RATING; text nechaj doslovne, ako ho klient napísal. Profilovku (96 px) ulož do img/recenzie/
// z Google Máp: Recenzie, obrázok pri mene (adresu stiahni s koncovkou =s96-c).
const fs = require('fs');

const SITE = 'https://martinjuriga.sk';
const SLUG = 'referencie';
const URL = `${SITE}/${SLUG}/`;
const REVIEW_LINK = 'https://g.page/r/CSP4a2bRfWK2EAE/review';
const RATING = { value: '4,8', count: 9 }; // všetky hodnotenia vrátane tých bez textu

const REVIEWS = [
  { name: 'Marek Žubor', img: 'marek.png', stars: 5, when: 'október 2026', home: true, text: 'Ak hľadáte niekoho, kto robí finančné poradenstvo poctivo, ľudsky a na najvyššej profesionálnej úrovni, ste na správnom mieste. S jeho prácou som maximálne spokojný, všetko mi detailne vysvetlil a nastavil riešenia presne na mieru. Jednoznačne odporúčam.' },
  { name: 'Miroslav Juriga', img: 'miroslav.png', stars: 5, when: 'október 2026', text: 'Som veľmi spokojný s pristupom, ochotou a celkovou spoluprácou. Všetko mi bolo trpezlivo a zrozumiteľne vysvetlené, vždy som dostal odpoveď na svoje otázky a cítil som, že mi naozaj chce pomôcť. Veľmi si vážim jeho ľudský pristup, profesionalitu a spoľahlivosť. Určite odporúčam a ďakujem za skvelú spoluprácu!' },
  { name: 'Maťo', img: 'mato.jpg', stars: 4, when: 'október 2026', home: true, text: 'Martin Juriga je skvelý v tom čo robi dokáže každého správne nasmerovať či si začiatočník alebo sa v tom čiastočne vyznáš povie ti tu správnu cestu . Odporúčam každému kto berie svoju budúcnosť vážne .' },
  { name: 'Šimon Greštiak', img: 'simon.png', stars: 4, when: 'október 2026', home: true, text: 'Spokojnosť, oceňujem Martinov pristup a rady. Je veľmi flexibilný a hlavne ľudský. Veľmi mi pomohol zorientovať sa vo financiách a naplánovať potrebné veci. Páči sa mi že počas stretnutí sa vieme pobaviť aj o bežnom živote. Odporúčam 👍' },
  { name: 'Adam Miškovič', img: 'adam.png', stars: 5, when: 'november 2026', text: 'Som s ním spokojný je ochotný a komunikatívny urcite ho odporúčam' },
  { name: 'Riso Maretta', img: 'riso.png', stars: 5, when: 'október 2026', text: 'Maximálna spokojnost s pánom Jurigom, je rychly, ustretovy a vybavi aj nemožné 😊' },
  { name: 'Filip Juriga', img: 'filip.png', stars: 5, when: 'november 2026', text: 'So službou som velmi spokojný a nemenil by som.' },
  { name: 'Beáta Alžbeta', img: 'beata.png', stars: 5, when: 'november 2026', text: '' },
  { name: 'Lucián Eugen', img: 'lucian.jpg', stars: 5, when: 'november 2026', text: '' },
];

const rd = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const wr = (f, s) => fs.writeFileSync(f, s.replace(/\n/g, '\r\n'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const GOOGLE_G = '<svg class="review__g" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.3c0-.8-.1-1.5-.2-2.3H12v4.3h5.9a5 5 0 0 1-2.2 3.3v2.8h3.6c2.1-1.9 3.3-4.8 3.3-8.1z"/><path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.8c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.9A11 11 0 0 0 12 23z"/><path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7H2.1a11 11 0 0 0 0 10z"/><path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 0 0 2.1 7l3.7 2.9C6.7 7.3 9.1 5.4 12 5.4z"/></svg>';
const stars = (n) => `<span class="review__stars" aria-label="${n} z 5 hviezdičiek">${'★'.repeat(n)}<span class="review__stars-off">${'★'.repeat(5 - n)}</span></span>`;
const card = (r, ind) => `${ind}<article class="review reveal">
${ind}  <div class="review__top">${stars(r.stars)}${GOOGLE_G}</div>
${ind}  ${r.text ? `<p>„${esc(r.text)}“</p>` : '<p class="review__empty">Hodnotenie bez komentára</p>'}
${ind}  <footer>${r.img ? `<img src="/img/recenzie/${r.img}" alt="" width="40" height="40" loading="lazy" />` : `<span>${esc(r.name.charAt(0))}</span>`}<div><strong>${esc(r.name)}</strong><small>Recenzia na Google · ${r.when}</small></div></footer>
${ind}</article>`;

const summary = (extra = '') => `<div class="rating reveal${extra}">
            <strong class="rating__value">${RATING.value}</strong>
            <div><span class="rating__stars" aria-hidden="true">★★★★★</span><small>${RATING.count} hodnotení na Google</small></div>
          </div>`;

// ---------- stránka /referencie/ ----------
const BODY = `    <!-- ============ ÚVOD ============ -->
    <section class="svc-hero svc-hero--calc">
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="container">
        <div class="svc-hero__copy">
          <ol class="crumbs reveal">
            <li><a href="/">Domov</a></li>
            <li aria-current="page">Referencie</li>
          </ol>
          <h1 class="reveal"><span class="pill h1-kicker"><span class="pill__dot"></span>Orava a Žilina</span> Referencie klientov</h1>
          <p class="svc-hero__lead reveal">Čo hovoria ľudia, s ktorými som riešil hypotéku, poistenie, investovanie či dôchodok. Všetky recenzie sú z môjho profilu na Google, prepísané doslovne.</p>
          ${summary()}
          <div class="hero__actions reveal">
            <a href="#kontakt" class="btn btn--primary">Dohodnúť stretnutie <span aria-hidden="true">→</span></a>
            <a href="${REVIEW_LINK}" class="btn btn--outline" target="_blank" rel="noopener">Napísať recenziu na Google</a>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ RECENZIE ============ -->
    <section class="section" id="recenzie">
      <div class="container">
        <div class="reviews reviews--page">
${REVIEWS.map((r) => card(r, '          ')).join('\n')}
        </div>
        <p class="reviews__more reveal">Spolupracovali sme? Budem rád, keď <a href="${REVIEW_LINK}" target="_blank" rel="noopener">napíšete pár slov na Google <span aria-hidden="true">→</span></a></p>
      </div>
    </section>

`;

const TITLE = 'Referencie klientov | Martin Juriga, finančný sprostredkovateľ Orava';
const DESC = `Čo hovoria klienti o spolupráci s Martinom Jurigom pri hypotékach, poistení a investovaní na Orave. Hodnotenie ${RATING.value} z 5 z ${RATING.count} recenzií na Google.`;
const LD = [
  {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Domov', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: 'Referencie', item: URL },
    ],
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

// ---------- úvod: tri recenzie a odkaz na všetky ----------
const HOME = `    <section class="section" id="referencie">
      <div class="container">
        <div class="section-head section-head--row reveal">
          <div>
            <span class="eyebrow">Referencie</span>
            <h2>Čo hovoria klienti</h2>
          </div>
          ${summary(' rating--home')}
        </div>
        <div class="reviews">
${REVIEWS.filter((r) => r.home).map((r) => card(r, '          ')).join('\n')}
        </div>
        <p class="reviews__more reveal"><a href="/referencie/" class="link">Všetky referencie <span aria-hidden="true">→</span></a></p>
      </div>
    </section>`;
let idx = rd('index.html');
const a = idx.indexOf('    <section class="section" id="referencie"');
const b = idx.indexOf('</section>', a) + '</section>'.length;
if (a < 0) throw new Error('index: sekcia #referencie chýba');
idx = idx.slice(0, a) + HOME + idx.slice(b);
idx = idx.replace('<!-- ============ REFERENCIE (zobrazí sa, keď main.js obsahuje recenzie) ============ -->', '<!-- ============ REFERENCIE (generuje tools/referencie.js) ============ -->');
wr('index.html', idx);
console.log('postavené: referencie + úvod');
