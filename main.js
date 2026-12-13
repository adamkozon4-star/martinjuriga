// Dopyty z formulára posiela serverová funkcia api/contact.js cez Resend.
const PHONE = '+421 915 448 705';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- meranie: telefonáty a dopyty ----------
   Udalosti idú do Vercel Web Analytics (bez cookies) a do Google Analytics, ak je na stránke gtag. */
const track = (name, data = {}) => {
  const props = { stranka: location.pathname, ...data };
  try { if (window.va) window.va('event', { name, data: props }); } catch {}
  try { if (window.gtag) window.gtag('event', name, props); } catch {}
};
document.addEventListener('click', (e) => {
  const a = e.target.closest && e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
  if (!a) return;
  const tel = a.getAttribute('href').startsWith('tel:');
  const miesto = a.closest('.mobile-bar') ? 'mobilna lista' : a.closest('.hero, .svc-hero') ? 'uvod' : a.closest('.footer') ? 'paticka' : 'stranka';
  track(tel ? 'Telefonat' : 'Email', { miesto });
});

/* ---------- header a mobilné menu ---------- */
const header = $('.header');
const burger = $('.burger');
const mobileBar = $('.mobile-bar');

const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle('is-scrolled', y > 20);
  if (mobileBar) mobileBar.classList.add('is-visible');
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

burger.addEventListener('click', () => {
  const open = header.classList.toggle('menu-open');
  burger.setAttribute('aria-expanded', open);
});
$$('.nav a').forEach((a) => a.addEventListener('click', () => {
  header.classList.remove('menu-open');
  burger.setAttribute('aria-expanded', 'false');
}));

/* ---------- rozbaľovacie menu Služby ---------- */
$$('.nav__drop').forEach((drop) => {
  const toggle = $('.nav__toggle', drop);
  const setOpen = (open) => {
    drop.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', open);
  };
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(!drop.classList.contains('is-open'));
  });
  document.addEventListener('click', (e) => { if (!drop.contains(e.target)) setOpen(false); });
  drop.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    setOpen(false);
    toggle.focus();
  });
});

/* ---------- odkazy na sekcie bez #kotvy v adrese (zdieľaný link sa otvorí hore) ---------- */
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href*="#"]');
  if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
  const url = new URL(a.href, location.href);
  if (url.pathname !== location.pathname || !url.hash) return;
  const target = url.hash === '#top' ? document.body : document.getElementById(decodeURIComponent(url.hash.slice(1)));
  if (!target) return;
  e.preventDefault();
  if (url.hash === '#top') window.scrollTo({ top: 0, behavior: 'smooth' });
  else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
});

/* ---------- postupné zobrazovanie ---------- */
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-in');
    io.unobserve(e.target);
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// súrodencom v jednej mriežke pridáme malé oneskorenie
$$('.reveal').forEach((el) => {
  const siblings = $$(':scope > .reveal', el.parentElement);
  const i = siblings.indexOf(el);
  if (i > 0) el.style.transitionDelay = `${Math.min(i, 6) * 80}ms`;
  io.observe(el);
});

/* ---------- postup: linka sa plní pri scrollovaní ---------- */
const steps = $('.steps');
const stepItems = $$('.step');
const road = $('.road');
const roadTiles = $$('.road__tile');
const wideSteps = matchMedia('(min-width: 901px)');
// sprievodca na 3D ceste: dĺžky na ceste od x = 40 po x = 950 (súradnice dosky 1000 × 360)
const roadGuide = (() => {
  const path = road && road.classList.contains('road--v2') && road.querySelector('.road__progress:not(.road__progress--glow)');
  if (!path || !path.getTotalLength) return null;
  const total = path.getTotalLength();
  let from = 0, to = total;
  for (let i = 0; i <= 400; i++) {
    const l = (total * i) / 400, x = path.getPointAtLength(l).x;
    if (x < 40) from = l;
    if (x <= 950) to = l;
  }
  const xs = roadTiles.map((t) => parseFloat(t.style.left) * 10);
  return { path, total, from, to, xs };
})();
const updateSteps = () => {
  if (!steps) return;
  const r = steps.getBoundingClientRect();
  const vh = window.innerHeight;
  const p = Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.25)));
  steps.style.setProperty('--p', `${12 + p * 76}%`);
  const active = Math.ceil(p * stepItems.length + 0.2);
  stepItems.forEach((s, i) => s.classList.toggle('is-active', i < active && p > 0));
  // 3D cesta sa vyfarbuje podľa vlastnej polohy: vrch dosky od 80 % po 30 % výšky obrazovky
  if (road && road.offsetParent) {
    const rr = road.getBoundingClientRect();
    const pr = Math.min(1, Math.max(0, (vh * 0.8 - rr.top) / (vh * 0.5)));
    let on = Math.ceil(pr * roadTiles.length + 0.15);
    if (roadGuide) {
      // Martin putuje po ceste: od začiatku dosky po koniec, za ním sa cesta rozsvieti
      const len = roadGuide.from + pr * (roadGuide.to - roadGuide.from);
      const pt = roadGuide.path.getPointAtLength(len);
      road.style.setProperty('--gx', `${(pt.x / 10).toFixed(2)}%`);
      road.style.setProperty('--gy', `${(pt.y / 3.6).toFixed(2)}%`);
      road.style.setProperty('--p', (len / roadGuide.total).toFixed(4));
      on = roadGuide.xs.filter((x) => pt.x >= x - 28).length;
    } else road.style.setProperty('--p', pr.toFixed(3));
    roadTiles.forEach((t, i) => t.classList.toggle('is-active', i < on && pr > 0));
    // karty krokov pod cestou svietia spolu so svojou dlaždicou
    // na desktope sú pod doskou karty napojené na dlaždice, na mobile sa kroky rozsvecujú postupne samy
    if (wideSteps.matches) stepItems.forEach((st, i) => st.classList.toggle('is-active', i < on && pr > 0));
  }
};
window.addEventListener('scroll', updateSteps, { passive: true });
updateSteps();

/* ---------- životné situácie (záložky) ---------- */
const tabs = $$('.life__tab');
const selectTab = (tab) => {
  tabs.forEach((t) => {
    const on = t === tab;
    t.classList.toggle('is-active', on);
    t.setAttribute('aria-selected', on);
    t.tabIndex = on ? 0 : -1;
    $(`#${t.getAttribute('aria-controls')}`).hidden = !on;
  });
};
tabs.forEach((t, i) => {
  t.addEventListener('click', () => selectTab(t));
  t.addEventListener('keydown', (e) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!d) return;
    const next = tabs[(i + d + tabs.length) % tabs.length];
    selectTab(next);
    next.focus();
  });
});

/* ---------- kalkulačka ---------- */
const eur = (n) => `${Math.round(n).toLocaleString('sk-SK')} €`;
const yearsLabel = (n) => `${n} ${n === 1 ? 'rok' : n < 5 ? 'roky' : 'rokov'}`;
const inputs = { amount: $('#amount'), years: $('#years'), rate: $('#rate') };
const profiles = $$('.profile[data-rate]');
let shown = 0;
let raf;

const animateTo = (target) => {
  cancelAnimationFrame(raf);
  const start = shown;
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / 500);
    shown = start + (target - start) * (1 - Math.pow(1 - k, 3));
    $('#r-total').textContent = eur(shown);
    if (k < 1) raf = requestAnimationFrame(step);
  };
  raf = requestAnimationFrame(step);
};

const futureValue = (P, months, r) => (r ? P * ((Math.pow(1 + r, months) - 1) / r) : P * months);

// graf: plná čiara = hodnota investície, prerušovaná = vklady bez úrokov
const drawChart = (P, years, r) => {
  const W = 400, H = 170, top = 10;
  const max = futureValue(P, years * 12, r);
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const m = (years * 12 * i) / 40;
    const x = (W * i) / 40;
    pts.push([x, H - (futureValue(P, m, r) / max) * (H - top), H - ((P * m) / max) * (H - top)]);
  }
  const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  $('#g-line').setAttribute('d', line);
  $('#g-area').setAttribute('d', `${line} L${W} ${H} L0 ${H} Z`);
  $('#g-dep').setAttribute('d', pts.map(([x, , y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' '));
  $('#g-mid').textContent = `o ${yearsLabel(Math.round(years / 2))}`;
  $('#g-end').textContent = `o ${yearsLabel(years)}`;
};

const setAlloc = (stocks) => {
  $('#alloc-stocks').style.width = `${stocks}%`;
  $('#alloc-s').textContent = `${stocks} %`;
  $('#alloc-b').textContent = `${100 - stocks} %`;
};

const calc = () => {
  const P = +inputs.amount.value;
  const years = +inputs.years.value;
  const r = +inputs.rate.value / 100 / 12;
  const total = futureValue(P, years * 12, r);
  const deposits = P * years * 12;

  Object.values(inputs).forEach((el) => {
    el.style.setProperty('--fill', `${((el.value - el.min) / (el.max - el.min)) * 100}%`);
  });
  $('#o-amount').textContent = eur(P);
  $('#o-years').textContent = yearsLabel(years);
  $('#r-years').textContent = yearsLabel(years);
  $('#o-rate').textContent = `${String(inputs.rate.value).replace('.', ',')} %`;
  $('#r-dep').textContent = eur(deposits);
  $('#r-gain').textContent = eur(total - deposits);
  drawChart(P, years, r);
  animateTo(total);
};

profiles.forEach((btn) => btn.addEventListener('click', () => {
  profiles.forEach((b) => {
    b.classList.toggle('is-active', b === btn);
    b.setAttribute('aria-checked', b === btn);
  });
  inputs.rate.value = btn.dataset.rate;
  setAlloc(+btn.dataset.stocks);
  calc();
}));

// ručná zmena výnosu zruší výber stratégie
inputs.rate?.addEventListener('input', () => {
  const match = profiles.find((b) => +b.dataset.rate === +inputs.rate.value);
  profiles.forEach((b) => {
    b.classList.toggle('is-active', b === match);
    b.setAttribute('aria-checked', b === match);
  });
  if (match) setAlloc(+match.dataset.stocks);
});
if (inputs.amount) {
  Object.values(inputs).forEach((el) => el.addEventListener('input', calc));
  calc();
}

/* ---------- hypotekárna kalkulačka (/hypotekarna-kalkulacka/) ----------
   Orientačné výpočty: splátka, koľko si môžem požičať (DTI 8× ročný príjem, DSTI 60 % po životnom minime
   pri úroku o 2 p. b. vyššom), refinancovanie. Výsledok sa prenesie do správy vo formulári. */
const mcalc = $('#mcalc');
if (mcalc) {
  const BASE_RATE = 3.9;          // orientačná sadzba pre výpočet limitu
  const STRESS = 2;               // NBS: splátka musí vyjsť aj pri úroku vyššom o 2 p. b.
  const ZM = { adult: 285, adult2: 199, kid: 130 }; // životné minimum, zaokrúhlené
  const v = (id) => +$('#mc-' + id).value;
  const pct = (n) => `${String(Math.round(n * 10) / 10).replace('.', ',')} %`;
  const pmt = (P, rate, years) => { const r = rate / 100 / 12, n = years * 12; return r ? (P * r) / (1 - (1 + r) ** -n) : P / n; };
  const pv = (pay, rate, years) => { const r = rate / 100 / 12, n = years * 12; return r ? (pay * (1 - (1 + r) ** -n)) / r : pay * n; };
  const fmt = { amount: eur, balance: eur, income: eur, debt: eur, rate: pct, old: pct, new: pct, years: yearsLabel, left: yearsLabel, age: (n) => `${n} rokov`, kids: (n) => String(n) };
  let mode = 'splatka', adults = 2, summary = '';
  const row = (label, value, cls = 'muted') => `<span><i class="dot dot--${cls}"></i>${label} <b>${value}</b></span>`;

  const run = () => {
    $$('input[type="range"]', mcalc).forEach((el) => {
      el.style.setProperty('--fill', `${((el.value - el.min) / (el.max - el.min)) * 100}%`);
      const out = $('#mc-o-' + el.id.slice(3));
      if (out) out.textContent = (fmt[el.id.slice(3)] || String)(+el.value);
    });
    let label, total, legend;
    if (mode === 'splatka') {
      const P = v('amount'), rate = v('rate'), years = v('years');
      const m = pmt(P, rate, years);
      label = 'Mesačná splátka';
      total = eur(m);
      legend = row('Celkovo zaplatíte', eur(m * years * 12)) + row('Z toho úroky', eur(m * years * 12 - P), 'blue');
      summary = `Kalkulačka – splátka: úver ${eur(P)}, úrok ${pct(rate)}, splatnosť ${yearsLabel(years)}, splátka ${eur(m)} mesačne.`;
    } else if (mode === 'limit') {
      const income = v('income'), kids = v('kids'), debt = v('debt'), age = v('age');
      const years = Math.max(5, Math.min(30, 65 - age));
      const zm = ZM.adult + (adults === 2 ? ZM.adult2 : 0) + ZM.kid * kids;
      const payMax = Math.max(0, (income - zm) * 0.6 - debt);
      const byDsti = pv(payMax, BASE_RATE + STRESS, years);
      const byDti = 8 * 12 * income;
      const max = Math.max(0, Math.floor(Math.min(byDsti, byDti) / 1000) * 1000);
      label = 'Banka vám približne požičia až';
      total = eur(max);
      legend = row(`Splátka pri ${pct(BASE_RATE)} na ${yearsLabel(years)}`, eur(pmt(max, BASE_RATE, years)))
        + row('Nehnuteľnosť pri 80 % LTV do', eur(max / 0.8), 'blue')
        + row('Vlastné zdroje (20 %)', eur((max / 0.8) * 0.2))
        + row('Rozhoduje pravidlo', byDsti < byDti ? 'splátky (DSTI)' : 'celkový dlh (DTI)');
      summary = `Kalkulačka – koľko si požičať: príjem domácnosti ${eur(income)} mesačne, žiadatelia ${adults}, deti ${kids}, iné splátky ${eur(debt)}, vek ${age} rokov. Orientačne ${eur(max)}.`;
    } else {
      const B = v('balance'), oldR = v('old'), newR = v('new'), left = v('left');
      const a = pmt(B, oldR, left), b = pmt(B, newR, left);
      const save = a - b;
      label = save >= 0 ? 'Mesačne ušetríte' : 'Splátka by stúpla o';
      total = eur(Math.abs(save));
      legend = row('Splátka pri ponuke vašej banky', eur(a)) + row('Splátka v novej banke', eur(b), 'blue') + row(`Za ${yearsLabel(left)} spolu`, eur(Math.abs(save) * left * 12));
      summary = `Kalkulačka – refinancovanie: zostatok ${eur(B)}, ponuka banky ${pct(oldR)}, nový úrok ${pct(newR)}, zostáva ${yearsLabel(left)}. Rozdiel v splátke ${eur(save)} mesačne.`;
    }
    $('#mc-label').textContent = label;
    $('#mc-total').textContent = total;
    $('#mc-legend').innerHTML = legend;
  };

  $$('.profile[data-mode]', mcalc).forEach((btn) => btn.addEventListener('click', () => {
    mode = btn.dataset.mode;
    $$('.profile[data-mode]', mcalc).forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', b === btn); });
    $$('.mcalc__mode', mcalc).forEach((m) => { m.hidden = m.dataset.mode !== mode; });
    run();
  }));
  $$('.mcalc__chip', mcalc).forEach((btn) => btn.addEventListener('click', () => {
    adults = +btn.dataset.adults;
    $$('.mcalc__chip', mcalc).forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-checked', b === btn); });
    run();
  }));
  $$('input[type="range"]', mcalc).forEach((el) => el.addEventListener('input', run));
  // výsledok ide do správy vo formulári, aby Martin videl, čo si klient počítal
  $('#mc-cta').addEventListener('click', () => {
    const f = $('#kontakt form');
    if (f) {
      const t = $('input[name="tema"][value="Hypotéka"]', f);
      if (t) t.checked = true;
      const msg = $('textarea[name="sprava"]', f);
      if (msg) msg.value = `${summary}\nChcem presný prepočet vo viacerých bankách.`;
    }
    track('Kalkulacka', { rezim: mode });
  });
  run();
}

/* ---------- strážca fixácie (/strazca-fixacie/) ----------
   Klient zadá koniec fixácie a údaje o úvere, uvidí zmenu splátky a nechá kontakt.
   Dopyt ide cez /api/contact ako téma Hypotéka, v správe je dátum, kedy sa ozvať. */
const fixguard = $('#fixguard');
if (fixguard) {
  const MONTHS = ['január', 'február', 'marec', 'apríl', 'máj', 'jún', 'júl', 'august', 'september', 'október', 'november', 'december'];
  const IN = ['januári', 'februári', 'marci', 'apríli', 'máji', 'júni', 'júli', 'auguste', 'septembri', 'októbri', 'novembri', 'decembri'];
  const AHEAD = 3; // koľko mesiacov vopred sa Martin ozve
  const v = (id) => +$('#fx-' + id).value;
  const pct = (n) => `${String(Math.round(n * 10) / 10).replace('.', ',')} %`;
  const pmt = (P, rate, years) => { const r = rate / 100 / 12, n = years * 12; return r ? (P * r) / (1 - (1 + r) ** -n) : P / n; };
  const fmt = { balance: eur, rate: pct, new: pct, left: yearsLabel };
  const row = (label, value, cls = 'muted') => `<span><i class="dot dot--${cls}"></i>${label} <b>${value}</b></span>`;
  const monthName = (m, y) => `${MONTHS[m - 1]} ${y}`;
  let summary = '';

  const run = () => {
    $$('input[type="range"]', fixguard).forEach((el) => {
      el.style.setProperty('--fill', `${((el.value - el.min) / (el.max - el.min)) * 100}%`);
      const key = el.id.slice(3);
      const out = $('#fx-o-' + key);
      if (out) out.textContent = (fmt[key] || String)(+el.value);
    });
    const m = v('month'), y = v('year');
    const B = v('balance'), oldR = v('rate'), newR = v('new'), left = v('left');
    const now = new Date();
    const monthsLeft = (y - now.getFullYear()) * 12 + (m - (now.getMonth() + 1));
    const callAt = new Date(y, m - 1 - AHEAD, 1);
    const callLabel = monthName(callAt.getMonth() + 1, callAt.getFullYear());
    const callIn = `v ${IN[callAt.getMonth()]} ${callAt.getFullYear()}`;
    const a = pmt(B, oldR, left), b = pmt(B, newR, left);
    const diff = b - a;

    $('#fx-label').textContent = diff >= 0 ? 'Splátka môže stúpnuť o' : 'Splátka môže klesnúť o';
    $('#fx-total').textContent = `${eur(Math.abs(diff))} mesačne`;
    $('#fx-legend').innerHTML = row(`Teraz pri ${pct(oldR)}`, eur(a))
      + row(`Po fixácii pri ${pct(newR)}`, eur(b), 'blue')
      + row('Do konca fixácie', monthsLeft > 0 ? `${monthsLeft} mes.` : 'už skončila');

    const when = $('#fx-when');
    if (monthsLeft <= AHEAD) {
      when.textContent = monthsLeft > 0
        ? `Fixácia vám končí o ${monthsLeft} mes., ozvem sa hneď po odoslaní.`
        : 'Fixácia vám už skončila alebo končí teraz, ozvem sa hneď po odoslaní.';
    } else {
      when.textContent = `Fixácia vám končí v ${IN[m - 1]} ${y}. Ozvem sa ${callIn}, keď je ešte dosť času porovnať ponuky.`;
    }
    summary = `Strážca fixácie – koniec fixácie: ${monthName(m, y)}`
      + `${monthsLeft <= AHEAD ? ' (ozvať sa HNEĎ)' : `, ozvať sa: ${callLabel}`}.`
      + ` Zostatok ${eur(B)}, súčasný úrok ${pct(oldR)}, zostáva ${yearsLabel(left)}, splátka teraz cca ${eur(a)}, pri ${pct(newR)} cca ${eur(b)}.`;
  };
  $$('input, select', fixguard).forEach((el) => el.addEventListener('input', run));
  run();

  const fxForm = $('#strazit');
  const fxStatus = $('.form__status', fxForm);
  fxForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    fxStatus.className = 'form__status';
    let ok = true;
    $$('[required]', fxForm).forEach((el) => {
      const valid = el.type === 'checkbox' ? el.checked : el.value.trim() !== '';
      el.classList.toggle('is-invalid', !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      fxStatus.textContent = 'Vyplňte prosím meno, telefón a súhlas.';
      fxStatus.classList.add('err');
      return;
    }
    const btn = $('button[type="submit"]', fxForm);
    btn.disabled = true;
    fxStatus.textContent = 'Odosielam…';
    try {
      const data = Object.fromEntries(new FormData(fxForm));
      if (data.botcheck) throw new Error('spam');
      Object.assign(data, { tema: 'Hypotéka', sprava: summary, stranka: location.pathname });
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!(res.ok && (await res.json()).ok === true)) throw new Error('send failed');
      track('Strazca fixacie', { mesiace: String(Math.max(0, (v('year') - new Date().getFullYear()) * 12 + v('month') - new Date().getMonth() - 1)) });
      fxForm.innerHTML = `<div class="fx-form__done"><h2>Hotovo, ustriehnem to.</h2><p>${$('#fx-when').textContent.replace(/^Fixácia vám končí v [^.]+\. /, '')} Ak sa niečo zmení, kedykoľvek mi zavolajte na <a href="tel:+421915448705">${PHONE}</a>.</p></div>`;
    } catch {
      fxStatus.textContent = `Niečo sa nepodarilo. Zavolajte mi prosím na ${PHONE}.`;
      fxStatus.classList.add('err');
      btn.disabled = false;
    }
  });
  $$('input', fxForm).forEach((el) => el.addEventListener('input', () => el.classList.remove('is-invalid')));
}

/* ---------- referencie ---------- */
// Sem doplň skutočné recenzie od klientov, sekcia sa potom zobrazí sama.
// { text: '…', name: 'Jana K.', place: 'Žilina' }
const REVIEWS = [];

if (REVIEWS.length) {
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  $('#reviews-list').innerHTML = REVIEWS.map((r) => `
    <article class="review reveal is-in">
      <span class="review__stars" aria-label="5 z 5 hviezdičiek">★★★★★</span>
      <p>„${esc(r.text)}“</p>
      <footer><span>${esc(r.name.charAt(0))}</span><div><strong>${esc(r.name)}</strong><small>${esc(r.place || '')}</small></div></footer>
    </article>`).join('');
  $('#referencie').hidden = false;
}

/* tlačidlá služieb predvyplnia tému vo formulári */
$$('[data-tema]').forEach((a) => a.addEventListener('click', () => {
  const radio = $(`input[name="tema"][value="${a.dataset.tema}"]`);
  if (radio) radio.checked = true;
}));

/* ---------- formulár ---------- */
const form = $('#contact-form');
const status = form && $('.form__status', form);

form?.addEventListener('submit', async (e) => {
  e.preventDefault();
  status.className = 'form__status';

  const required = $$('[required]', form);
  let ok = true;
  required.forEach((el) => {
    const valid = el.type === 'checkbox' ? el.checked : el.value.trim() !== '';
    el.classList.toggle('is-invalid', !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    status.textContent = 'Vyplňte prosím meno, telefón a súhlas.';
    status.classList.add('err');
    return;
  }

  const btn = $('button[type="submit"]', form);
  btn.disabled = true;
  status.textContent = 'Odosielam…';
  try {
    const data = Object.fromEntries(new FormData(form));
    if (data.botcheck) throw new Error('spam');
    data.stranka = location.pathname;
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    const ok = res.ok && (await res.json()).ok === true;
    if (!ok) throw new Error('send failed');
    track('Dopyt', { tema: data.tema || '' });
    form.reset();
    status.textContent = '';
    setSent(true);
  } catch {
    status.textContent = `Niečo sa nepodarilo. Zavolajte mi prosím na ${PHONE}.`;
    status.classList.add('err');
  } finally {
    btn.disabled = false;
  }
});
if (form) $$('input', form).forEach((el) => el.addEventListener('input', () => el.classList.remove('is-invalid')));

// po odoslaní sa formulár zbalí a ostane poďakovanie s tlačidlom na novú správu
const done = form && document.createElement('div');
if (done) {
  done.className = 'form__done';
  done.setAttribute('role', 'status');
  done.innerHTML = `
    <svg class="form__done-ic" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M20 33l8 8 16-17"/></svg>
    <h3 tabindex="-1">Ďakujem, správa odišla!</h3>
    <p>Ozvem sa vám do 24 hodín a dohodneme si stretnutie, osobne alebo online.</p>
    <button type="button" class="btn btn--light form__again">Napísať ďalšiu správu <span aria-hidden="true">↺</span></button>`;
  form.appendChild(done);
}
function setSent(on) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const from = form.offsetHeight;
  form.classList.toggle('is-sent', on);
  const to = form.offsetHeight;
  if (!reduce) form.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 550, easing: 'cubic-bezier(.2, .7, .2, 1)' });
  if (on) {
    $('h3', done).focus({ preventScroll: true });
    const top = form.getBoundingClientRect().top;
    if (top < 80 || top > innerHeight * .55) window.scrollBy({ top: top - 110, behavior: reduce ? 'auto' : 'smooth' });
  } else {
    $('input[name="meno"]', form)?.focus({ preventScroll: true });
  }
}
done?.querySelector('.form__again').addEventListener('click', () => setSent(false));

/* ---------- počítadlá čísel ---------- */
const counters = $$('[data-count]');
const countIO = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (!e.isIntersecting) return;
    countIO.unobserve(e.target);
    const el = e.target;
    const target = +el.dataset.count;
    const suffix = el.dataset.suffix || '';
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(target * (1 - Math.pow(1 - k, 3))) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}, { threshold: 0.6 });
counters.forEach((c) => countIO.observe(c));

/* ---------- úvod: paralaxa a svetlo za kurzorom ---------- */
const hero = $('.hero');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (hero && !reduced && matchMedia('(pointer: fine)').matches) {
  const layers = [['.hero__circle', 14], ['.hero__ring', 22], ['.hero__person', 8], ['.years-badge', 34], ['.h-card--chart', 40], ['.h-card--badge', 30], ['.hero__round', 26]]
    .map(([sel, d]) => [$(sel, hero), d]).filter(([el]) => el);
  let raf2;
  hero.addEventListener('mousemove', (e) => {
    cancelAnimationFrame(raf2);
    raf2 = requestAnimationFrame(() => {
      const r = hero.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach(([el, d]) => { el.style.translate = `${(-x * d).toFixed(1)}px ${(-y * d).toFixed(1)}px`; });
      hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
      hero.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
  hero.addEventListener('mouseleave', () => layers.forEach(([el]) => { el.style.translate = ''; }));
}

/* ---------- pozadie s horami: pri scrollovaní sa pomaly posúva až po koniec obrázka ---------- */
const pageBg = $('.page-bg');
if (pageBg) {
  let bgRaf;
  const updBg = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    pageBg.style.setProperty('--bp', max > 0 ? Math.min(1, scrollY / max).toFixed(4) : 0);
  };
  window.addEventListener('scroll', () => { cancelAnimationFrame(bgRaf); bgRaf = requestAnimationFrame(updBg); }, { passive: true });
  window.addEventListener('resize', updBg);
  updBg();
}

/* ---------- niť medzi výsledkami a sľubom ---------- */
const thread = $('.promise__thread');
if (thread) {
  const upd = () => {
    const r = thread.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (r.height + vh * 0.25)));
    thread.style.setProperty('--p', reduced ? 1 : p.toFixed(3));
  };
  window.addEventListener('scroll', upd, { passive: true });
  upd();
}

const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// galéria fotiek kancelárie: kliknutím sa otvorí veľká fotka, šípky / swipe listujú
$$('[data-lightbox]').forEach((gal) => {
  const items = [...gal.querySelectorAll('a')];
  if (!items.length) return;
  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Fotky kancelárie');
  box.innerHTML = '<img class="lightbox__img" alt="" /><p class="lightbox__cap"></p>' +
    '<button class="lightbox__close" aria-label="Zavrieť"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '<button class="lightbox__prev" aria-label="Predchádzajúca fotka"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
    '<button class="lightbox__next" aria-label="Ďalšia fotka"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
  document.body.appendChild(box);
  const img = box.querySelector('.lightbox__img');
  const cap = box.querySelector('.lightbox__cap');
  let i = 0, lastFocus = null, startX = null;
  const show = (n) => {
    i = (n + items.length) % items.length;
    const a = items[i], alt = a.querySelector('img').alt;
    img.src = a.href; img.alt = alt;
    cap.textContent = `${alt} · ${i + 1} / ${items.length}`;
  };
  const open = (n) => { lastFocus = document.activeElement; show(n); box.classList.add('is-open'); document.body.style.overflow = 'hidden'; box.querySelector('.lightbox__close').focus(); };
  const close = () => { box.classList.remove('is-open'); document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); };
  items.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); open(n); }));
  box.querySelector('.lightbox__close').addEventListener('click', close);
  box.querySelector('.lightbox__prev').addEventListener('click', () => show(i - 1));
  box.querySelector('.lightbox__next').addEventListener('click', () => show(i + 1));
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  document.addEventListener('keydown', (e) => {
    if (!box.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  box.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', (e) => {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX; startX = null;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
  });
});

/* ---------- blog: zvýraznenie aktuálnej kapitoly v obsahu ---------- */
const tocLinks = $$('.post-toc a');
if (tocLinks.length && 'IntersectionObserver' in window) {
  const map = new Map(tocLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  const setActive = (id) => tocLinks.forEach((a) => a.classList.toggle('is-active', a === map.get(id)));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
  }, { rootMargin: '-20% 0px -70% 0px' });
  map.forEach((_, id) => { const h = document.getElementById(id); if (h) io.observe(h); });
}
