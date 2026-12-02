/* =========================================================
   AISTHESIS — interactions
   ========================================================= */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- data: the ten works ---------- */
  const WORKS = [
    { no: '01', room: 'Morphe', planet: 'Earth', title: 'Almería’s Sea of Greenhouses', sensor: 'Landsat 9 · OLI-2', date: 'Acquired May 24, 2022', type: 'Natural-color satellite image', place: 'El Ejido, Almería, Spain', id: 'NASA Earth Observatory', desc: 'White greenhouse roofs cover the coastal plain of Almería in a dense, seemingly endless patchwork. From orbit, agricultural infrastructure becomes an abstract surface of repeated rectangles. The image resembles a digital map, but every pale cell is a working structure. This exhibition opens with a landscape that looks designed because it is.', credit: 'NASA Earth Observatory · Almería’s Sea of Greenhouses' },
    { no: '02', room: 'Morphe', planet: 'Mars', title: 'Stair-Stepped Martian Mounds', sensor: 'Mars Reconnaissance Orbiter · HiRISE', date: 'Acquired June 22, 2008', type: 'Enhanced-color high-resolution orbital photograph', place: 'Meridiani Planum, Mars', id: 'PSP_008930_1880', desc: 'Layered sedimentary rock forms concentric terraces inside a Martian crater. The image emphasizes the extraordinary surface detail resolved by HiRISE, revealing geological structures that resemble an abstract drawing.', credit: 'NASA/JPL-Caltech/University of Arizona · PSP_008930_1880' },
    { no: '03', room: 'Morphe', planet: 'Mars', title: 'CTX Mosaic of Gale Crater', sensor: 'Mars Reconnaissance Orbiter · CTX', date: 'Orbital context mosaic', type: 'Grayscale wide-area orbital image', place: 'Gale Crater, Mars', id: 'Mars Reconnaissance Orbiter · Context Camera', desc: 'CTX captures large areas of Mars in black and white, making crater walls, valleys and sedimentary formations read like a topographic map. The grayscale image emphasizes spatial context rather than enhanced-color surface detail.', credit: 'NASA/JPL-Caltech/MSSS · CTX' },
    { no: '04', room: 'Chroma', planet: 'Earth', title: 'Landsat: Surface Temperature', sensor: 'Landsat 8 · OLI / TIRS', date: 'Landsat 8 OLI/TIRS comparison', type: 'Surface reflectance and land surface temperature comparison', place: 'Tampa Bay, Florida, Earth', id: 'USGS · Landsat 8 OLI/TIRS imagery', desc: 'The same landscape can be rendered as a multispectral surface-reflectance image or as a temperature map. The paired views reveal how Landsat’s optical and thermal sensors translate different measurements into visible color.', credit: 'USGS · Landsat 8 OLI/TIRS Collection 2' },
    { no: '05', room: 'Chroma', planet: 'Earth', title: 'Lake Eyre, South Australia', sensor: 'Landsat 7 · ETM+', date: 'Acquired July 29, 1999', type: 'False-color multispectral satellite image', place: 'Lake Eyre, South Australia, Earth', id: 'NASA Earth Observatory · Lake Eyre', desc: 'Brilliant cyan saltwater and mineral deposits interrupt the ochre desert. Although this image resembles an ASTER mineral map, the original image was made with Landsat 7’s ETM+ instrument. Its colors are a deliberate translation of non-visible wavelengths.', credit: 'NASA Earth Observatory · Lake Eyre, South Australia' },
    { no: '06', room: 'Chroma', planet: 'Earth', title: 'Los Angeles Surface Temperature', sensor: 'ISS · ECOSTRESS', date: 'Acquired July 22–August 14, 2018', type: 'Thermal infrared land-surface temperature map', place: 'Los Angeles, California, Earth', id: 'PIA22703', desc: 'An early-morning temperature map turns Los Angeles into a spectrum of heat. Red indicates warmer surfaces and blue indicates cooler ones. The camera does not record visible color: the palette is assigned to measured thermal infrared data.', credit: 'NASA/JPL-Caltech · PIA22703' },
    { no: '07', room: 'Chroma', planet: 'Mars', title: 'Gusev Crater by Day and Night', sensor: 'Mars Odyssey · THEMIS', date: 'Daytime and nighttime infrared observations', type: 'Paired thermal infrared images', place: 'Gusev Crater, Mars', id: 'PIA06444', desc: 'Two grayscale infrared views show how the same Martian terrain changes between day and night. Differences in thermal behavior help distinguish materials and reveal structures that an ordinary visible-light image cannot capture.', credit: 'NASA/JPL/Arizona State University · PIA06444' },
    { no: '08', room: 'Noesis', planet: 'Mars', title: 'Nili Fossae Across the Spectrum', sensor: 'Mars Reconnaissance Orbiter · CRISM', date: 'Acquired June 21, 2007', type: 'Natural-color and spectral mineral maps', place: 'Nili Fossae, Mars', id: 'PIA10073', desc: 'Four views of the same Martian terrain reveal different information. CRISM’s imaging spectrometer records hundreds of spectral channels, allowing iron-bearing and silicate minerals to be represented through artificial colors.', credit: 'NASA/JPL-Caltech/JHUAPL · PIA10073' },
    { no: '09', room: 'Noesis', planet: 'Earth', title: 'Blooming Gibraltar', sensor: 'Suomi NPP · VIIRS / Aqua · MODIS', date: 'Acquired March 8, 2017', type: 'Ocean-color satellite composite', place: 'Strait of Gibraltar, Mediterranean Sea', id: 'NASA Earth Observatory · Image 90058', desc: 'Blue and green phytoplankton patterns swirl through the Strait of Gibraltar. NASA ocean-color observations show the interaction of Atlantic and Mediterranean waters. Its swirling patterns become a constructed image when spectral measurements are assigned visible colors.', credit: 'NASA Earth Observatory · Blooming Gibraltar' },
    { no: '10', room: 'Noesis', planet: 'Earth', title: 'Lake Fitri, Chad', sensor: 'Terra · ASTER', date: 'Acquired May 19, 2017', type: 'False-color multispectral satellite image', place: 'Lake Fitri, Chad, Earth', id: 'PIA24018', desc: 'Bright cyan water, red vegetation and dark dune fields transform a seasonal lake into a striking abstract composition. ASTER’s multispectral bands make material differences legible through assigned color.', credit: 'NASA/METI/AIST · ASTER Science Team · PIA24018' }
  ];

  /* ---------- language (EN / KR shows Korean subtitles) ---------- */
  const setLang = (lang) => {
    root.dataset.lang = lang;
    $$('.lang__btn').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));
    try { localStorage.setItem('aisthesis-lang', lang); } catch (e) { /* storage unavailable */ }
  };
  let saved = 'en';
  try { saved = localStorage.getItem('aisthesis-lang') || 'en'; } catch (e) { /* ignore */ }
  setLang(saved);
  $$('.lang__btn').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));

  /* ---------- EN/KR is fixed: flip to white when the background behind it is dark ---------- */
  const langEl = $('.lang');
  const bgAt = (x, y) => {
    langEl.style.visibility = 'hidden';
    let el = document.elementFromPoint(x, y);
    langEl.style.visibility = '';
    while (el) {
      const c = getComputedStyle(el).backgroundColor;
      const m = c.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0.5)) return m.slice(0, 3).map(Number);
      el = el.parentElement;
    }
    return [255, 255, 255];
  };
  const syncLang = () => {
    /* desktop: EN/KR always sits on the white top strip */
    if (getComputedStyle(document.querySelector('.page'), '::before').display !== 'none') { langEl.classList.toggle('on-dark', !!root.dataset.mapTint); return; }
    const r = langEl.getBoundingClientRect();
    const [R, G, B] = bgAt(r.left + r.width / 2, r.top + r.height / 2);
    langEl.classList.toggle('on-dark', (0.299 * R + 0.587 * G + 0.114 * B) < 140);
  };
  let langRaf = 0;
  const queueLang = () => { cancelAnimationFrame(langRaf); langRaf = requestAnimationFrame(syncLang); };
  window.addEventListener('scroll', queueLang, { passive: true });
  window.addEventListener('resize', queueLang);
  /* the Map tint fades in over .45s — check again once it has settled */
  new MutationObserver(() => { queueLang(); setTimeout(syncLang, 500); }).observe(document.getElementById('map'), { attributes: true, attributeFilter: ['class'] });
  setTimeout(syncLang, 50);

  /* ---------- sidebar: colour per section (Figma left column) ---------- */
  const TONES = {
    hero:  { bg: '--t-hero',  dark: false },
    about: { bg: '--t-about', dark: false },
    rooms: { bg: '--t-rooms', dark: true },
    map:   { bg: '--t-map',   dark: true },
    foot:  { bg: '--t-foot',  dark: false }
  };
  const navLinks = $$('.sidebar__nav a[href^="#"]');
  const setTone = (name, id) => {
    const t = TONES[name] || TONES.hero;
    root.style.setProperty('--tone', `var(${t.bg})`);
    root.style.setProperty('--side-ink', t.dark ? '#fff' : '#000');
    root.toggleAttribute('data-tone-dark', t.dark);
    navLinks.forEach(a => a.classList.toggle('is-current', !!id && a.getAttribute('href') === '#' + id));
  };
  const toneObserver = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) setTone(en.target.dataset.tone, en.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('[data-tone]').forEach(s => toneObserver.observe(s));
  const atTop = () => { if (window.scrollY < 300) setTone('hero'); };
  window.addEventListener('scroll', atTop, { passive: true });
  atTop();

  /* ---------- mobile menu ---------- */
  const sidebar = $('.sidebar');
  const menuBtn = $('.menu-toggle');
  const setMenu = (open) => {
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    sidebar.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  };
  menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
  $$('.sidebar__body a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && sidebar.classList.contains('is-open')) { setMenu(false); menuBtn.focus(); } });

  /* ---------- images: drop anything whose file is missing ---------- */
  const guardImg = (img, onFail) => {
    const fail = () => { img.remove(); onFail && onFail(); };
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener('error', fail, { once: true });
  };

  /* ---------- hero slider ---------- */
  let slides = $$('.hero__slide');
  const nextBtn = $('.hero__next');
  let idx = 0, timer = null;
  const show = (n) => {
    if (!slides.length) return;
    idx = (n + slides.length) % slides.length;
    slides.forEach((s, i) => { s.classList.toggle('is-active', i === idx); s.toggleAttribute('aria-hidden', i !== idx); });
    nextBtn.hidden = slides.length < 2;
  };
  $$('.hero__slide img').forEach(img => guardImg(img, () => {
    slides.filter(s => !s.querySelector('img')).forEach(s => s.remove());
    slides = $$('.hero__slide');
    show(0);
  }));
  const stop = () => clearInterval(timer);
  const play = () => { if (!reduceMotion) { stop(); timer = setInterval(() => show(idx + 1), 6000); } };
  nextBtn.addEventListener('click', () => { show(idx + 1); play(); });
  const hero = $('.hero');
  hero.addEventListener('mouseenter', stop);
  hero.addEventListener('mouseleave', play);
  show(0);
  play();

  /* ---------- rooms carousel ---------- */
  const track = $('.rooms__track');
  const cards = $$('.room-card', track);
  const roomNo = $('.rooms__current');
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const current = () => Math.round(track.scrollLeft / step());
  const goRoom = (n) => {
    const i = (n + cards.length) % cards.length;   /* wraps 3 → 1 */
    track.scrollTo({ left: Math.min(i * step(), track.scrollWidth - track.clientWidth), behavior: reduceMotion ? 'auto' : 'smooth' });
    roomNo.textContent = i + 1;
    active = i;
  };
  let active = 0;
  $('.rooms__prev').addEventListener('click', () => goRoom(active - 1));
  $('.rooms__next').addEventListener('click', () => goRoom(active + 1));
  let scrollT;
  track.addEventListener('scroll', () => {
    clearTimeout(scrollT);
    scrollT = setTimeout(() => {   /* manual swipe: sync the counter once scrolling settles */
      const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
      if (Math.abs(track.scrollLeft - Math.min(active * step(), track.scrollWidth - track.clientWidth)) > 8) {
        active = atEnd ? cards.length - 1 : current();
        roomNo.textContent = active + 1;
      }
    }, 120);
  }, { passive: true });
  cards.forEach((c, i) => c.addEventListener('click', () => goRoom(i)));


  /* ---------- map: room list moves the marker ---------- */
  const MARKER = { morphe: [87.1, 83.5], chroma: [77.5, 55.6], noesis: [41.6, 13.8] };
  const marker = $('.map__marker');
  const ICONS = { morphe: ['#icon-morphe', '0 0 499 499', '--c-morphe'], chroma: ['#icon-chroma', '0 0 449 455', '--c-chroma'], noesis: ['#icon-noesis', '0 0 499 499', '--c-noesis'] };
  const setRoom = (room) => {
    const [x, y] = MARKER[room];
    marker.style.left = x + '%';
    marker.style.top = y + '%';
    const [href, vb, col] = ICONS[room];
    marker.setAttribute('viewBox', vb);
    marker.querySelector('use').setAttribute('href', href);
    marker.style.fill = `var(${col})`;
    $$('.map__rooms button').forEach(b => b.classList.toggle('is-active', b.dataset.room === room));
  };
  const mapSec = $('#map');
  const tint = (room) => {
    mapSec.classList.remove('tint-morphe', 'tint-chroma', 'tint-noesis');
    mapSec.classList.toggle('is-tinted', !!room);
    if (room) mapSec.classList.add('tint-' + room);
    if (room) root.dataset.mapTint = room; else delete root.dataset.mapTint;
  };
  $$('.map__rooms button').forEach(b => {
    const go = () => { setRoom(b.dataset.room); tint(b.dataset.room); };
    b.addEventListener('click', go);
    b.addEventListener('mouseenter', go);
    b.addEventListener('focus', go);
  });
  $('.map__rooms').addEventListener('mouseleave', () => tint(null));
  $('.map__rooms').addEventListener('focusout', e => { if (!e.currentTarget.contains(e.relatedTarget)) tint(null); });
  setRoom('noesis');

  /* ---------- works: render, filter, accordion ---------- */
  const list = $('#work-list');
  const esc = (s) => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  list.innerHTML = WORKS.map(w => `
    <li class="work" data-room="${w.room}" data-planet="${w.planet}">
      <button class="work__head" type="button" aria-expanded="false" aria-controls="work-${w.no}">
        <span class="work__num">${w.no}</span>
        <span class="work__title">${esc(w.title)}</span>
        <span class="work__plus" aria-hidden="true"></span>
      </button>
      <div class="work__panel" id="work-${w.no}" role="region" aria-label="${esc(w.title)}">
        <div>
          <div class="work__body">
            <div>
              <p class="work__desc">${esc(w.desc)}</p>
            </div>
            <dl class="work__meta">
              <dt>Instrument</dt><dd>${esc(w.sensor)}</dd>
              <dt>Acquired</dt><dd>${esc(w.date.replace(/^Acquired /, ''))}</dd>
              <dt>Location</dt><dd>${esc(w.place)}</dd>
            </dl>
          </div>
        </div>
      </div>
    </li>`).join('');

  const toggleWork = (item, open) => {
    item.classList.toggle('is-open', open);
    $('.work__head', item).setAttribute('aria-expanded', String(open));
  };
  list.addEventListener('click', e => {
    const head = e.target.closest('.work__head');
    if (head) toggleWork(head.parentElement, !head.parentElement.classList.contains('is-open'));
  });
  toggleWork($('.work', list), true);   /* first work open, as in the design */

  $$('.chip').forEach(chip => chip.addEventListener('click', () => {
    $$('.chip').forEach(c => c.classList.toggle('is-active', c === chip));
    const f = chip.dataset.filter;
    $$('.work', list).forEach(w => { w.hidden = !(f === 'all' || w.dataset.room === f || w.dataset.planet === f); });
  }));

  /* ---------- back to top (the sidebar is fixed, so #top can't be scrolled to) ---------- */
  $$('.to-top, .brand').forEach(el => el.addEventListener('click', e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    if (history.replaceState) history.replaceState(null, '', location.pathname);
  }));

  /* ---------- newsletter (front-end only, no backend yet) ---------- */
  const sub = $('.subscribe');
  sub.addEventListener('submit', e => {
    e.preventDefault();
    const msg = $('.subscribe__msg', sub);
    const v = sub.email.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.textContent = 'Please enter a valid email address.'; sub.email.focus(); return; }
    msg.textContent = 'Thank you — see you at Ilmin on Dec 18.';
    sub.reset();
  });

  /* ---------- reveal on scroll ---------- */
  if (!reduceMotion) {
    const els = $$('.section__title, .about__grid, .room-card, .map__grid, .work, .dark__grid, .dark__archive');
    els.forEach(el => el.classList.add('reveal'));
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.1 });
    els.forEach(el => io.observe(el));
  }
})();
