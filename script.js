// ===================================================================
// HERZ ROUTES — script.js
// ===================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Language switch (BS/EN) ---------- */
  function setLang(lang) {
    document.querySelectorAll('[data-en]').forEach(el => {
      if (lang === 'en') {
        if (el.dataset.bsOriginal === undefined) el.dataset.bsOriginal = el.innerHTML;
        el.innerHTML = el.dataset.en;
      } else if (el.dataset.bsOriginal !== undefined) {
        el.innerHTML = el.dataset.bsOriginal;
      }
    });
    document.querySelectorAll('[data-en-placeholder]').forEach(el => {
      if (lang === 'en') {
        if (el.dataset.bsPlaceholder === undefined) el.dataset.bsPlaceholder = el.placeholder;
        el.placeholder = el.dataset.enPlaceholder;
      } else if (el.dataset.bsPlaceholder !== undefined) {
        el.placeholder = el.dataset.bsPlaceholder;
      }
    });
    document.documentElement.lang = lang;
    document.querySelectorAll('.lang-switch button').forEach(b => {
      b.classList.toggle('active', b.dataset.lang === lang);
    });
  }
  document.getElementById('langBs')?.addEventListener('click', () => setLang('bs'));
  document.getElementById('langEn')?.addEventListener('click', () => setLang('en'));

  /* ---------- Extras (Dodatne aktivnosti) — clickable browsing ---------- */
  const extraMediaEls = Array.from(document.querySelectorAll('.extra-media'));
  const extraImages = extraMediaEls.map(el => {
    const m = el.style.backgroundImage.match(/url\(["']?(.*?)["']?\)/);
    return m ? m[1] : '';
  });
  let extraIndex = 0;
  extraMediaEls.forEach((el, i) => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
      extraIndex = i;
      openLightbox(extraImages[extraIndex]);
      updateLightboxNavVisibility(true);
    });
  });

  function showExtra(delta) {
    extraIndex = (extraIndex + delta + extraImages.length) % extraImages.length;
    lightboxImg.src = extraImages[extraIndex];
  }
  document.getElementById('lightboxPrev')?.addEventListener('click', (e) => { e.stopPropagation(); showExtra(-1); });
  document.getElementById('lightboxNext')?.addEventListener('click', (e) => { e.stopPropagation(); showExtra(1); });
  function updateLightboxNavVisibility(show) {
    document.getElementById('lightboxPrev').style.display = show ? 'flex' : 'none';
    document.getElementById('lightboxNext').style.display = show ? 'flex' : 'none';
  }

  /* ---------- Kontakt forma: povezivanje ture sa smjestajem ---------- */
  const needsStay = document.getElementById('needsStay');
  const stayField = document.getElementById('stayField');
  needsStay?.addEventListener('change', () => {
    stayField.style.display = needsStay.checked ? 'block' : 'none';
  });

  /* ---------- Mobile menu ---------- */
  const header = document.getElementById('siteHeader');
  const hamburger = document.getElementById('hamburgerBtn');
  hamburger?.addEventListener('click', () => {
    header.classList.toggle('menu-open');
  });
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => header.classList.remove('menu-open'));
  });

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
  ];

  const grid = document.getElementById('galleryGrid');
  function renderGallery(filter) {
    grid.innerHTML = '';
    galleryItems
      .filter(item => filter === 'all' || item.cat === filter)
      .forEach(item => {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.innerHTML = `<img src="${item.img}" alt="Herz Routes — ${item.cat}" loading="lazy">`;
        div.addEventListener('click', () => { openLightbox(item.img); updateLightboxNavVisibility(false); });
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

  /* ---------- Lightbox ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  function openLightbox(src) {
    lightboxImg.src = src;
    lightbox.classList.add('open');
  }
  document.getElementById('lightboxClose').addEventListener('click', () => {
    lightbox.classList.remove('open');
  });
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) lightbox.classList.remove('open');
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
