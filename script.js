// ===================================================================
// HERZ ROUTES — script.js
// ===================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Language switch (dropdown: BS/EN/DE/FR/AR/FA) ---------- */
  const RTL_LANGS = ['ar', 'fa'];
  const LANG_LABELS = { bs: 'BS', en: 'EN', de: 'DE', fr: 'FR', ar: 'AR', fa: 'FA' };

  function setLang(lang) {
    document.querySelectorAll('[data-en]').forEach(el => {
      if (el.dataset.bsOriginal === undefined) el.dataset.bsOriginal = el.innerHTML;
      const key = 'lang' + lang.charAt(0).toUpperCase() + lang.slice(1); // e.g. langDe
      if (lang === 'bs') {
        el.innerHTML = el.dataset.bsOriginal;
      } else if (el.dataset[key]) {
        el.innerHTML = el.dataset[key];
      } else if (el.dataset.en) {
        el.innerHTML = el.dataset.en; // fallback to English if a translation is missing
      }
    });
    document.querySelectorAll('[data-en-placeholder]').forEach(el => {
      if (el.dataset.bsPlaceholder === undefined) el.dataset.bsPlaceholder = el.placeholder;
      const key = 'lang' + lang.charAt(0).toUpperCase() + lang.slice(1) + 'Placeholder';
      if (lang === 'bs') {
        el.placeholder = el.dataset.bsPlaceholder;
      } else if (el.dataset[key]) {
        el.placeholder = el.dataset[key];
      } else if (el.dataset.enPlaceholder) {
        el.placeholder = el.dataset.enPlaceholder;
      }
    });
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGS.includes(lang) ? 'rtl' : 'ltr';
    document.body.classList.toggle('rtl-mode', RTL_LANGS.includes(lang));
    const label = document.getElementById('langMenuLabel');
    if (label) label.textContent = LANG_LABELS[lang] || lang.toUpperCase();
    document.querySelectorAll('.lang-menu button').forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    closeLangMenu();
  }

  const langMenuBtn = document.getElementById('langMenuBtn');
  const langMenu = document.getElementById('langMenu');
  function closeLangMenu() {
    langMenu?.classList.remove('open');
    langMenuBtn?.setAttribute('aria-expanded', 'false');
  }
  langMenuBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = langMenu.classList.toggle('open');
    langMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });
  document.querySelectorAll('.lang-menu button').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.lang));
  });
  document.addEventListener('click', (e) => {
    if (langMenu && !langMenu.contains(e.target) && e.target !== langMenuBtn) closeLangMenu();
  });

  /* ---------- Lightbox (shared: gallery + extras, both browsable) ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  let currentImages = [];
  let currentIndex = 0;

  function openLightboxAt(images, index) {
    currentImages = images;
    currentIndex = index;
    lightboxImg.src = currentImages[currentIndex];
    lightbox.classList.add('open');
    updateLightboxNavVisibility(currentImages.length > 1);
  }
  function showDelta(delta) {
    currentIndex = (currentIndex + delta + currentImages.length) % currentImages.length;
    lightboxImg.src = currentImages[currentIndex];
  }
  function updateLightboxNavVisibility(show) {
    document.getElementById('lightboxPrev').style.display = show ? 'flex' : 'none';
    document.getElementById('lightboxNext').style.display = show ? 'flex' : 'none';
  }
  document.getElementById('lightboxPrev')?.addEventListener('click', (e) => { e.stopPropagation(); showDelta(-1); });
  document.getElementById('lightboxNext')?.addEventListener('click', (e) => { e.stopPropagation(); showDelta(1); });
  document.getElementById('lightboxClose').addEventListener('click', () => {
    lightbox.classList.remove('open');
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'ArrowLeft') showDelta(-1);
    if (e.key === 'ArrowRight') showDelta(1);
    if (e.key === 'Escape') lightbox.classList.remove('open');
  });

  /* ---------- Tour card photos — clickable browsing ---------- */
  const tourMediaEls = Array.from(document.querySelectorAll('.tour-media'));
  const tourImages = tourMediaEls.map(el => {
    const m = el.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);
    return m ? m[1] : '';
  });
  tourMediaEls.forEach((el, i) => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => openLightboxAt(tourImages, i));
  });

  /* ---------- Extras (Dodatne aktivnosti) — clickable browsing ---------- */
  const extraMediaEls = Array.from(document.querySelectorAll('.extra-media'));
  const extraImages = extraMediaEls.map(el => {
    const m = el.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);
    return m ? m[1] : '';
  });
  extraMediaEls.forEach((el, i) => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => openLightboxAt(extraImages, i));
  });

  /* ---------- Kontakt forma: povezivanje ture sa smjestajem ---------- */
  const needsStay = document.getElementById('needsStay');
  const stayField = document.getElementById('stayField');
  needsStay?.addEventListener('change', () => {
    stayField.style.display = needsStay.checked ? 'block' : 'none';
  });

  /* ---------- Mobile menu (accessible) ---------- */
  const header = document.getElementById('siteHeader');
  const hamburger = document.getElementById('hamburgerBtn');
  function setMenu(open) {
    header.classList.toggle('menu-open', open);
    hamburger?.setAttribute('aria-expanded', String(open));
  }
  hamburger?.setAttribute('aria-expanded', 'false');
  hamburger?.setAttribute('aria-controls', 'siteNav');
  hamburger?.addEventListener('click', (e) => {
    e.stopPropagation();
    setMenu(!header.classList.contains('menu-open'));
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => setMenu(false));
  });
  document.addEventListener('click', (e) => {
    if (!header.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { setMenu(false); closeLangMenu(); }
  });

  /* ---------- Header shadow on scroll + active section link ---------- */
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-book)'));
  const sectionMap = new Map();
  navLinks.forEach(a => {
    const sec = document.querySelector(a.getAttribute('href'));
    if (sec) sectionMap.set(sec, a);
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          navLinks.forEach(l => l.classList.remove('active'));
          sectionMap.get(en.target)?.classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sectionMap.forEach((_, sec) => io.observe(sec));
  }

  /* ---------- Gallery data ---------- *
   * Zamijeni "img" putanje stvarnim fotografijama.
   * Dodaj/oduzmi stavke po potrebi — kartice se generišu automatski. */
  const galleryItems = [
    { cat: 'hiking',    img: 'hiking.jpg' },
    { cat: 'hiking',    img: 'hiking2.jpg' },
    { cat: 'kayak',     img: 'kayak.jpg' },
    { cat: 'kayak',     img: 'kayak2.jpg' },
    { cat: 'moto',      img: 'moto.jpg' },
    { cat: 'moto',      img: 'moto2.jpg' },
    { cat: 'enduro',    img: 'enduro.jpg' },
    { cat: 'enduro',    img: 'enduro2.jpg' },
    { cat: 'boat',      img: 'boat.jpg' },
    { cat: 'boat',      img: 'boat2.jpg' },
    { cat: 'paintball', img: 'paintball.jpg' },
    { cat: 'paintball', img: 'paintball2.jpg' },
    { cat: 'viaferrata',img: 'viaferrata.jpg' },
    { cat: 'viaferrata',img: 'viaferrata2.jpg' },
    { cat: 'paragliding', img: 'paragliding.jpg' },
    { cat: 'paragliding', img: 'paragliding2.jpg' },
    { cat: 'skuteri', img: 'skuteri.jpg' },
    { cat: 'skuteri', img: 'skuteri2.jpg' },
    { cat: 'prevoz', img: 'prevoz.jpg' },
    { cat: 'prevoz', img: 'prevoz2.jpg' },
  ];

  const grid = document.getElementById('galleryGrid');
  function renderGallery(filter) {
    grid.innerHTML = '';
    const filtered = galleryItems.filter(item => filter === 'all' || item.cat === filter);
    const filteredImages = filtered.map(item => item.img);
    filtered.forEach((item, i) => {
      const div = document.createElement('div');
      div.className = 'gallery-item';
      div.innerHTML = `<img src="${item.img}" alt="Herz Routes — ${item.cat}" loading="lazy">`;
      div.addEventListener('click', () => openLightboxAt(filteredImages, i));
      grid.appendChild(div);
    });
  }
  renderGallery('all');

  document.querySelectorAll('.gallery-filters button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gallery-filters button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.filter);
    });
  });

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        a.style.maxHeight = a.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Back to top ---------- */
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 600);
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

});
