// Stránky pre mestá: /namestovo/, /dolny-kubin/, /tvrdosin/, /trstena/
// Spúšťa sa z koreňa repozitára:  node tools/mesta.js
// Hlavička, kontakt a pätička sa berú z hotovej podstránky hypoteky-a-uvery/index.html,
// takže po zmene hlavičky alebo pätičky (build_pages.py) stačí skript spustiť znova.
const fs = require('fs');
const path = require('path');

const SITE = 'https://martinjuriga.sk';
const rd = (f) => fs.readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
const wr = (f, s) => fs.writeFileSync(f, s.replace(/\n/g, '\r\n'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const strip = (s) => s.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

const OFFICE = 'Bernolákova 19/13, 028 01 Trstená';
const MAP = 'https://www.google.com/maps/search/?api=1&query=Martin+Juriga+Bernol%C3%A1kova+19%2F13+Trsten%C3%A1';

const TOWNS = [
  {
    slug: 'namestovo', name: 'Námestovo', loc: 'v Námestove', gen: 'z Námestova', area: 'Námestovsko',
    title: 'Hypotéka a finančné plánovanie Námestovo | Martin Juriga',
    desc: 'Hypotéky, refinancovanie, poistenie a investície pre Námestovo, Zákamenné, Rabču, Oravskú Polhoru a okolie. Porovnám viac bánk a poisťovní. Prvé stretnutie zdarma.',
    lead: 'Pomáham ľuďom z Námestova a okolitých obcí s hypotékou, poistením, investovaním aj dôchodkom. Porovnám ponuky viacerých bánk a poisťovní a papiere vybavím za vás. Stretneme sa u vás, v kancelárii v Trstenej alebo online.',
    villages: ['Zákamenné', 'Rabča', 'Oravská Polhora', 'Lokca', 'Klin', 'Breza', 'Hruštín', 'Novoť', 'Bobrov', 'Vavrečka', 'Zubrohlava', 'Rabčice', 'Oravská Jasenica', 'Ťapešovo'],
    img: ['kancelaria-stol', 1600, 1200, 'Stôl v kancelárii, kde sa stretávame s klientmi'],
    localH: 'Bývanie, rodina<br /><span class="text-muted">aj práca za hranicami.</span>',
    local: [
      'Na Námestovsku sa veľa ľudí rozhoduje medzi bytom v meste a stavbou domu v obci. Pri stavbe na vlastnom pozemku banka uvoľňuje peniaze po etapách a chce rozpočet aj stavebné povolenie. Prejdeme to spolu vopred, aby ste mali peniaze vtedy, keď ich stavba potrebuje.',
      'Ak pracujete v Česku, Rakúsku či Nemecku alebo máte časť príjmu zo zahraničia, nie každá banka ho posúdi rovnako. Práve tu sa oplatí porovnať viac bánk naraz, rozdiel v schválenej sume môže byť citeľný.',
      'K hypotéke myslím aj na životné poistenie a poistenie domu, aby splátka a poistky spolu sedeli k rodinnému rozpočtu.',
    ],
    faq: [
      ['Stretneme sa priamo v Námestove?', 'Áno. Za klientmi chodím osobne, takže sa môžeme stretnúť u vás doma v Námestove alebo v obci, kde bývate. Ak vám to vyhovuje viac, príďte do kancelárie v Trstenej, alebo to vyriešime online.'],
      ['Vybavíte hypotéku na stavbu domu v obci pri Námestove?', 'Áno. Pri výstavbe banka čerpá úver po etapách podľa rozpočtu a postupu stavby. Pomôžem vám pripraviť rozpočet, doklady k pozemku a stavebnému povoleniu a pri čerpaní komunikujem s bankou.'],
      ['Pracujem v zahraničí. Dostanem hypotéku?', 'Často áno, no závisí to od banky, krajiny, typu pracovnej zmluvy a toho, ako dlho tam pracujete. Niektoré banky príjem zo zahraničia započítajú celý, iné len čiastočne. Prepočítam vám to vo viacerých bankách naraz.'],
      ['Končí mi fixácia. Oplatí sa prejsť do inej banky?', 'Niekedy áno, niekedy stačí ponuka vašej banky. Porovnám, čo vám ponúkajú ostatné banky, a ak sa prechod oplatí, refinancovanie vybavím za vás. Začnite to riešiť aspoň dva až tri mesiace pred koncom fixácie.'],
      ['Koľko zaplatím za vaše služby?', 'Nič. Prvé stretnutie aj vybavenie sú pre vás bezplatné. Odmenu mi vypláca finančná inštitúcia, s ktorou zmluvu uzatvoríte.'],
    ],
  },
  {
    slug: 'dolny-kubin', name: 'Dolný Kubín', loc: 'v Dolnom Kubíne', gen: 'z Dolného Kubína', area: 'Dolnokubínsko',
    title: 'Hypotéka a finančné plánovanie Dolný Kubín | Martin Juriga',
    desc: 'Hypotéky, refinancovanie, poistenie a investície pre Dolný Kubín, Istebné, Oravský Podzámok, Veličnú a okolie. Porovnám viac bánk a poisťovní. Prvé stretnutie zdarma.',
    lead: 'Pochádzam z Medzibrodia nad Oravou, takže Dolný Kubín a okolie poznám. Pomôžem vám s hypotékou, refinancovaním, poistením aj investovaním a porovnám ponuky viacerých bánk a poisťovní. Osobne u vás, v kancelárii v Trstenej alebo online.',
    villages: ['Medzibrodie nad Oravou', 'Istebné', 'Oravský Podzámok', 'Veličná', 'Kňažia', 'Zázrivá', 'Párnica', 'Pucov', 'Chlebnice', 'Dlhá nad Oravou', 'Sedliacka Dubová', 'Malatiná'],
    img: ['kancelaria-salonik', 1600, 1200, 'Salónik v kancelárii na stretnutia s klientmi'],
    localH: 'Byt na sídlisku<br /><span class="text-muted">alebo starší dom na prerábku.</span>',
    local: [
      'V Dolnom Kubíne ľudia často kupujú byt na Brezovci či Bysterci alebo starší rodinný dom, ktorý treba prerobiť. Pri staršom dome rozhoduje znalecký posudok a to, či sa rekonštrukcia oplatí financovať spolu s kúpou. Prepočítame obe cesty.',
      'Na rekonštrukciu nemusí byť vždy najlepší spotrebný úver. Úver so zabezpečením nehnuteľnosťou máva nižší úrok a dlhšiu splatnosť. Ukážem vám, čo vyjde lacnejšie pri vašej sume.',
      'Veľa klientov z Dolného Kubína má zmluvy roztrúsené v rôznych bankách a poisťovniach. Pri audite zmlúv ich dáme do poriadku a často nájdeme poistku, za ktorú platíte zbytočne.',
    ],
    faq: [
      ['Stretneme sa v Dolnom Kubíne?', 'Áno. Za klientmi chodím osobne, takže sa stretneme u vás doma v Dolnom Kubíne alebo v obci v okolí. Môžete prísť aj do kancelárie v Trstenej, alebo to vyriešime online.'],
      ['Kupujem starší dom, ktorý treba prerobiť. Ako to s hypotékou?', 'Banka vychádza zo znaleckého posudku. Niekedy sa dá kúpa aj rekonštrukcia financovať spolu jednou hypotékou, inokedy je lepšie rozdeliť to. Prepočítam vám obe možnosti vo viacerých bankách.'],
      ['Je na rekonštrukciu lepšia hypotéka alebo spotrebný úver?', 'Pri vyšších sumách vychádza úver so zabezpečením nehnuteľnosťou zvyčajne lacnejšie, pri menších sumách môže byť jednoduchší spotrebný úver. Záleží od sumy, doby splácania a vašej situácie.'],
      ['Viete skontrolovať zmluvy, ktoré už mám?', 'Áno, audit zmlúv je jedna z vecí, ktoré robím najčastejšie. Pozrieme sa na životné aj majetkové poistenie, sporenie a úvery a poviem vám, čo má zmysel nechať a čo zmeniť.'],
      ['Koľko zaplatím za vaše služby?', 'Nič. Prvé stretnutie aj vybavenie sú pre vás bezplatné. Odmenu mi vypláca finančná inštitúcia, s ktorou zmluvu uzatvoríte.'],
    ],
  },
  {
    slug: 'tvrdosin', name: 'Tvrdošín', loc: 'v Tvrdošíne', gen: 'z Tvrdošína', area: 'Tvrdošínsko',
    title: 'Hypotéka a finančné plánovanie Tvrdošín | Martin Juriga',
    desc: 'Hypotéky, refinancovanie, poistenie a investície pre Tvrdošín, Nižnú, Podbiel, Zuberec, Habovku a okolie. Kancelária v neďalekej Trstenej. Prvé stretnutie zdarma.',
    lead: 'Z Tvrdošína je to do mojej kancelárie v Trstenej len kúsok. Pomôžem vám s hypotékou, refinancovaním, poistením aj investovaním a porovnám ponuky viacerých bánk a poisťovní. Osobne u vás, v kancelárii alebo online.',
    villages: ['Nižná', 'Podbiel', 'Habovka', 'Zuberec', 'Oravský Biely Potok', 'Liesek', 'Vitanová', 'Brezovica', 'Čimhová', 'Štefanov nad Oravou'],
    img: ['kancelaria-zasadacky', 1600, 1200, 'Zasadačka v kancelárii v Trstenej'],
    localH: 'Dom, chata pod Roháčmi<br /><span class="text-muted">aj vlastné podnikanie.</span>',
    local: [
      'Okolie Tvrdošína je plné rodinných domov a chát. Ak uvažujete o druhej nehnuteľnosti, napríklad o chate alebo apartmáne na prenájom, banky pri nej môžu chcieť viac vlastných zdrojov ako pri prvom bývaní. Prepočítame, koľko budete potrebovať.',
      'Veľa ľudí tu podniká, v remesle, cestovnom ruchu alebo na živnosť popri zamestnaní. Pri živnostníkoch banky posudzujú príjem najmä z daňového priznania a každá to robí trochu inak, preto porovnanie viacerých bánk pomáha ešte viac.',
      'Pri dome myslím aj na poistenie nehnuteľnosti a domácnosti so správne nastavenou poistnou sumou, aby vám pri škode poisťovňa nevyplatila menej, než stojí oprava.',
    ],
    faq: [
      ['Kde sa stretneme?', 'Kancelária je v Trstenej na Bernolákovej 19/13, z Tvrdošína je to kúsok. Rád prídem aj za vami domov do Tvrdošína alebo okolitej obce, prípadne to vyriešime online.'],
      ['Dá sa hypotékou financovať chata alebo apartmán na prenájom?', 'Áno, ale pri ďalšej nehnuteľnosti, ktorá nie je vaše prvé bývanie, môžu banky požadovať viac vlastných zdrojov a prísnejšie posudzovať príjem. Prepočítam vám, koľko budete potrebovať a ktorá banka vyjde najlepšie.'],
      ['Podnikám. Dostanem hypotéku?', 'Áno, banky poskytujú hypotéky aj živnostníkom a konateľom firiem. Príjem sa posudzuje najmä z daňového priznania a podmienky sa medzi bankami líšia, preto porovnám viac bánk naraz.'],
      ['Dom mám poistený roky. Stačí to?', 'Možno nie. Staré zmluvy majú často nízku poistnú sumu, ktorá nezodpovedá dnešným cenám stavebných prác. Skontrolujem vám zmluvu a poviem, či je nastavená správne.'],
      ['Koľko zaplatím za vaše služby?', 'Nič. Prvé stretnutie aj vybavenie sú pre vás bezplatné. Odmenu mi vypláca finančná inštitúcia, s ktorou zmluvu uzatvoríte.'],
    ],
  },
  {
    slug: 'trstena', name: 'Trstená', loc: 'v Trstenej', gen: 'z Trstenej', area: 'Trstená a okolie',
    title: 'Hypotéka a finančné plánovanie Trstená | Martin Juriga',
    desc: 'Kancelária v Trstenej na Bernolákovej 19/13. Hypotéky, refinancovanie, poistenie, investície a dôchodok pre Trstenú, Ústie nad Priehradou, Hladovku a okolie. Prvé stretnutie zdarma.',
    lead: 'Kanceláriu mám priamo v Trstenej na Bernolákovej 19/13. Príďte sa porozprávať o hypotéke, poistení, investovaní či dôchodku. Porovnám ponuky viacerých bánk a poisťovní a papiere vybavím za vás.',
    villages: ['Ústie nad Priehradou', 'Hladovka', 'Suchá Hora', 'Liesek', 'Brezovica', 'Vitanová', 'Čimhová', 'Štefanov nad Oravou', 'Nižná', 'Tvrdošín'],
    img: ['kancelaria-fasada', 1600, 1200, 'Budova kancelárie na Bernolákovej ulici v Trstenej'],
    localH: 'Kancelária na Bernolákovej.<br /><span class="text-muted">Stačí si dohodnúť termín.</span>',
    local: [
      'V kancelárii v Trstenej máme pokoj na to, aby sme prešli všetko poriadne: vaše zmluvy, príjmy, plány aj to, čo vás trápi. Prvé stretnutie trvá zvyčajne do hodiny a je zadarmo.',
      'Aby som mal na vás čas, dohodnite si termín vopred telefonicky alebo cez formulár nižšie. Ak sa vám nechce cestovať, prídem za vami alebo to vyriešime online.',
      'Na jednom mieste vybavíte hypotéku aj refinancovanie, životné a majetkové poistenie, investovanie, sporenie pre deti aj II. a III. pilier.',
    ],
    faq: [
      ['Kde presne je kancelária?', `V Trstenej na adrese ${OFFICE}. Cestu nájdete na <a href="${MAP}" class="link" target="_blank" rel="noopener">Google Mapách</a>.`],
      ['Musím sa objednať vopred?', 'Odporúčam to. Zavolajte mi alebo napíšte cez formulár a dohodneme si termín, ktorý vám vyhovuje, aby som mal na vás dosť času.'],
      ['Pomôžete aj s II. a III. pilierom?', 'Áno. Skontrolujem, v akom fonde máte II. pilier a či vám sedí k veku, a pomôžem nastaviť III. pilier aj investovanie na dôchodok.'],
      ['Končí mi fixácia. Čo mám robiť?', 'Ozvite sa aspoň dva až tri mesiace pred koncom fixácie. Porovnám ponuku vašej banky s ostatnými a ak sa prechod oplatí, refinancovanie vybavím za vás.'],
      ['Koľko zaplatím za vaše služby?', 'Nič. Prvé stretnutie aj vybavenie sú pre vás bezplatné. Odmenu mi vypláca finančná inštitúcia, s ktorou zmluvu uzatvoríte.'],
    ],
  },
];

const SERVICES = [
  ['/hypoteky-a-uvery/', 'Hypotéka', 'Kúpa bytu či domu, výstavba alebo rekonštrukcia. Porovnám ponuky bánk a vybavím všetko po podpis.'],
  ['/refinancovanie/', 'Refinancovanie', 'Končí vám fixácia? Zistím, či sa oplatí prejsť do inej banky, a prechod vybavím za vás.'],
  ['/zivotne-poistenie/', 'Životné poistenie', 'Poistenie nastavené na skutočné riziká: vážne choroby, úraz, invaliditu a zabezpečenie rodiny.'],
  ['/majetkove-poistenie/', 'Poistenie domu a bytu', 'Nehnuteľnosť, domácnosť aj zodpovednosť so správne nastavenou poistnou sumou.'],
  ['/investovanie/', 'Investovanie a sporenie', 'Pravidelné aj jednorazové investovanie a sporenie pre deti podľa vašich cieľov.'],
  ['/dochodok/', 'Dôchodok', 'Kontrola II. piliera, III. pilier a plán, aby ste sa nespoliehali len na štát.'],
];

// ---------- šablóna z hotovej podstránky ----------
const shell = rd('hypoteky-a-uvery/index.html');
const cut = (s, a, b) => { const i = s.indexOf(a); const j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('chýba: ' + a); return s.slice(i, j + b.length); };
const headTail = shell.slice(shell.indexOf('\n  <link rel="preconnect"'), shell.indexOf('\n  <script type="application/ld+json">'));
const top = cut(shell, '<body', '\n  <main>').replace(/ aria-current="page"/g, '');
const stage = cut(shell, '        <div class="hero__visual svc-hero__visual reveal">', '          </div>\n        </div>');
const defsStart = shell.lastIndexOf('<svg width="0" height="0"', shell.indexOf('id="gGlass"'));
const defs = shell.slice(defsStart, shell.indexOf('</svg>', defsStart) + 6);
const contactAndFoot = shell.slice(shell.indexOf('    <!-- ============ KONTAKT'));

const ld = (t) => {
  const url = `${SITE}/${t.slug}/`;
  return [
    {
      '@context': 'https://schema.org', '@type': 'FinancialService', '@id': `${url}#sluzba`,
      name: `Martin Juriga – finančné plánovanie, ${t.name}`, url, telephone: '+421915448705',
      image: `${SITE}/img/martin-juriga.jpg`, description: t.desc,
      address: { '@type': 'PostalAddress', streetAddress: 'Bernolákova 19/13', postalCode: '028 01', addressLocality: 'Trstená', addressCountry: 'SK' },
      hasMap: MAP,
      areaServed: [{ '@type': 'City', name: t.name }, ...t.villages.map((v) => ({ '@type': 'Place', name: v }))],
      parentOrganization: { '@type': 'Organization', name: 'MeruCompany, s.r.o.' },
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Domov', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Kde pomáham', item: `${SITE}/#kde` },
        { '@type': 'ListItem', position: 3, name: t.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: t.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })),
    },
  ];
};

const body = (t) => {
  const others = TOWNS.filter((o) => o.slug !== t.slug);
  return `    <!-- ============ ÚVOD ============ -->
    <section class="svc-hero svc-hero--stage">
      <div class="hero__bg" aria-hidden="true"></div>
      <div class="container svc-hero__inner">
        <div class="svc-hero__copy">
          <ol class="crumbs reveal">
            <li><a href="/">Domov</a></li>
            <li><a href="/#kde">Kde pomáham</a></li>
            <li aria-current="page">${t.name}</li>
          </ol>
          <h1 class="reveal"><span class="pill h1-kicker"><span class="pill__dot"></span>${t.name} a okolie</span> Hypotéka, poistenie a investície ${t.loc}</h1>
          <p class="svc-hero__lead reveal">${t.lead}</p>
          <div class="hero__actions reveal">
            <a href="#kontakt" class="btn btn--primary">Nezáväzná konzultácia <span aria-hidden="true">→</span></a>
            <a href="tel:+421915448705" class="btn btn--outline">+421 915 448 705</a>
          </div>
          <ul class="hero__trust reveal">
            <li><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Prvé stretnutie zdarma</li>
            <li><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Osobne aj online</li>
            <li><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>Registrovaný v NBS</li>
          </ul>
        </div>

${stage.replace(/alt="[^"]*"/, `alt="Martin Juriga, finančné plánovanie pre ${esc(t.area)}"`)}
      </div>
    </section>

    <!-- ============ S ČÍM POMÔŽEM ============ -->
    <section class="section" id="pomoc">
      <div class="container">
        <div class="section-head reveal">
          <span class="eyebrow">S čím pomôžem</span>
          <h2>Financie pre ľudí<br />${t.gen} a okolia.</h2>
          <p class="text-muted">Banky, poisťovne aj investičné spoločnosti pod jednou strechou. Vyberám to, čo sedí vám.</p>
        </div>
        ${defs}
        <div class="svc-grid">
${SERVICES.map(([href, h, p]) => `          <article class="svc-card svc-card--plain reveal">
            <h3>${h}</h3>
            <p>${p}</p>
            <a href="${href}" class="svc-card__link">Viac <span aria-hidden="true">→</span></a>
          </article>`).join('\n')}
        </div>
      </div>
    </section>

    <!-- ============ MIESTNE ============ -->
    <section class="section section--soft section--panel svc-why">
      <div class="container">
        <div class="about">
          <div class="about__media reveal">
            <div class="about__block" aria-hidden="true"></div>
            <img src="/img/${t.img[0]}-1600.webp" srcset="/img/${t.img[0]}-800.webp 800w, /img/${t.img[0]}-1600.webp 1600w" sizes="(max-width: 900px) 90vw, 560px" width="${t.img[1]}" height="${t.img[2]}" loading="lazy" alt="${esc(t.img[3])}" />
            <div class="about__stat">
              <strong>0 €</strong>
              <span>platíte za moje služby</span>
            </div>
          </div>

          <div class="about__copy">
            <span class="eyebrow reveal">${t.area}</span>
            <h2 class="reveal">${t.localH}</h2>
${t.local.map((p) => `            <p class="reveal">${p}</p>`).join('\n')}
            <p class="reveal"><strong>Pomáham aj v obciach:</strong></p>
            <ul class="geo-towns geo-towns--plain reveal">
              ${t.villages.map((v) => `<li>${v}</li>`).join('')}
            </ul>
            <a href="#kontakt" class="btn btn--dark reveal">Dohodnúť stretnutie <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ FAQ ============ -->
    <section class="section" id="faq">
      <div class="container faq">
        <div class="section-head reveal">
          <span class="eyebrow">Časté otázky</span>
          <h2>Otázky klientov ${t.gen}</h2>
          <span class="script-accent">rád odpoviem</span>
          <p class="text-muted">Nenašli ste odpoveď? <a href="#kontakt" class="link">Napíšte mi.</a></p>
          <img class="faq__photo" src="/img/martin-ruky-800.webp" srcset="/img/martin-ruky-800.webp 800w, /img/martin-ruky-1600.webp 1600w" sizes="320px" width="1142" height="1600" loading="lazy" alt="Usmiaty Martin Juriga" />
        </div>

        <div class="faq__list">
${t.faq.map(([q, a], i) => `          <details class="faq__item reveal"${i ? '' : ' open'}>
            <summary>${q}<span class="faq__icon"></span></summary>
            <p>${a}</p>
          </details>`).join('\n')}
        </div>
      </div>
      <div class="container">
        <p class="svc-read reveal">Prečítajte si aj: <a href="/blog/hypoteka-orava/">Hypotéka na Orave krok za krokom <span aria-hidden="true">→</span></a> · <a href="/blog/koniec-fixacie-hypoteky/">Končí vám fixácia? <span aria-hidden="true">→</span></a> · <a href="/blog/kolko-si-mozem-pozicat-hypoteka/">Koľko si môžem požičať? <span aria-hidden="true">→</span></a></p>
        <p class="svc-read reveal">Pomáham aj v okolí: ${others.map((o) => `<a href="/${o.slug}/">${o.name}</a>`).join(' · ')}</p>
      </div>
    </section>

`;
};

const page = (t) => {
  const url = `${SITE}/${t.slug}/`;
  const ldHtml = ld(t).map((x) => `  <script type="application/ld+json">\n  ${JSON.stringify(x)}\n  </script>`).join('\n');
  return `<!doctype html>
<html lang="sk">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${t.title}</title>
  <meta name="description" content="${esc(t.desc)}" />
  <link rel="canonical" href="${url}" />
  <meta name="theme-color" content="#fbf8f5" />
  <link rel="icon" href="/favicon.ico" sizes="48x48" />
  <link rel="icon" href="/img/favicon-96.png" type="image/png" sizes="96x96" />
  <link rel="icon" href="/img/favicon-192.png" type="image/png" sizes="192x192" />
  <meta name="robots" content="index, follow, max-image-preview:large" />
  <link rel="apple-touch-icon" href="/img/apple-touch-icon.png" />
  <meta property="og:type" content="website" />
  <meta property="og:title" content="${esc(t.title)}" />
  <meta property="og:description" content="${esc(t.desc)}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${SITE}/img/og.jpg" />
  <meta property="og:locale" content="sk_SK" />
${headTail}
${ldHtml}
</head>
${top}
  <main>
${body(t)}${contactAndFoot}`;
};

if (require.main === module) {
  for (const t of TOWNS) {
    fs.mkdirSync(t.slug, { recursive: true });
    wr(path.join(t.slug, 'index.html'), page(t));
  }
  console.log('postavené:', TOWNS.map((t) => t.slug).join(', '));
}
module.exports = { TOWNS };
