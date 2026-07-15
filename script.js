// ===================================================================
// HERZ ROUTES — script.js
// ===================================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Language switch (single toggle button) ---------- */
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
    const btn = document.getElementById('langToggle');
    if (btn) {
      btn.dataset.lang = lang;
      btn.textContent = lang === 'en' ? 'BS' : 'EN';
    }
  }
  document.getElementById('langToggle')?.addEventListener('click', () => {
    const current = document.getElementById('langToggle').dataset.lang;
    setLang(current === 'en' ? 'bs' : 'en');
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
