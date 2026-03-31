/* ============================================
   artbykookie — Main JavaScript
   Author: KanchanBhoj
   ============================================ */

// ── DATA LAYER (localStorage, shared with admin) ──
const STORAGE_KEYS = {
  paintings:   'artvena_paintings',
  categories:  'artvena_categories',
  settings:    'artvena_settings'
};

function getData(key) {
  try { return JSON.parse(localStorage.getItem(key)) || null; }
  catch { return null; }
}

// Sample data — shown when admin has no data yet
const SAMPLE_PAINTINGS = [
  { id: 's1', title: 'Bruno — Golden Light',     image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=600&fit=crop', medium: 'Oil on Canvas', year: '2025', categories: ['Dog', 'Oil on Canvas'], featured: true },
  { id: 's2', title: 'Whiskers — Regal Pose',    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&h=600&fit=crop', medium: 'Watercolor',    year: '2025', categories: ['Cat', 'Watercolor'],    featured: true },
  { id: 's3', title: 'Coco — Puppy Eyes',        image: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&h=600&fit=crop', medium: 'Acrylic',       year: '2024', categories: ['Dog', 'Acrylic'],       featured: true },
  { id: 's4', title: 'Luna — Midnight Gaze',     image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&h=600&fit=crop', medium: 'Oil on Canvas', year: '2024', categories: ['Cat', 'Oil on Canvas'], featured: true },
  { id: 's5', title: 'Max — Noble Spirit',        image: 'https://images.unsplash.com/photo-1558788353-f76d92427f16?w=600&h=600&fit=crop', medium: 'Watercolor',    year: '2024', categories: ['Dog', 'Watercolor'],    featured: true },
  { id: 's6', title: 'Bella — Gentle Soul',      image: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600&h=600&fit=crop', medium: 'Oil on Canvas', year: '2024', categories: ['Cat', 'Oil on Canvas'], featured: false },
  { id: 's7', title: 'Rocky — Adventure Time',   image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=600&fit=crop', medium: 'Acrylic',       year: '2023', categories: ['Dog', 'Acrylic'],       featured: false },
  { id: 's8', title: 'Kiwi — Feathered Friend',  image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=600&h=600&fit=crop', medium: 'Watercolor',    year: '2023', categories: ['Bird', 'Watercolor'],   featured: false },
  { id: 's9', title: 'Shadow — The Silent One',  image: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?w=600&h=600&fit=crop', medium: 'Oil on Canvas', year: '2023', categories: ['Cat', 'Oil on Canvas'], featured: false },
];

const DEFAULT_CATEGORIES = [
  { id: 'dog',         name: 'Dog' },
  { id: 'cat',         name: 'Cat' },
  { id: 'bird',        name: 'Bird' },
  { id: 'oiloncanvas', name: 'Oil on Canvas' },
  { id: 'watercolor',  name: 'Watercolor' },
  { id: 'acrylic',     name: 'Acrylic' },
];

function getPaintings() {
  const stored = getData(STORAGE_KEYS.paintings);
  return (stored && stored.length > 0) ? stored : SAMPLE_PAINTINGS;
}
function getCategories() {
  return getData(STORAGE_KEYS.categories) || DEFAULT_CATEGORIES;
}
function getSettings() {
  return getData(STORAGE_KEYS.settings) || {};
}

// HTML escape
function esc(str) {
  const div = document.createElement('div');
  div.textContent = str || '';
  return div.innerHTML;
}


// ── APPLY SETTINGS ──
function applySettings() {
  const s = getSettings();

  if (s.instagram) {
    const url = 'https://instagram.com/' + s.instagram;
    ['nav-ig', 'mobile-ig', 'ig-cta-link'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.href = url;
    });
    const ctaEl = document.getElementById('ig-cta-link');
    if (ctaEl) ctaEl.textContent = '@' + s.instagram;
  }

  if (s.email) {
    const el = document.getElementById('contact-email');
    if (el) {
      el.href = 'mailto:' + s.email;
      el.textContent = s.email;
    }
  }
}


// ── RENDER GALLERY ──
function renderGallery() {
  const paintings  = getPaintings();
  const categories = getCategories();

  // Build category filter buttons
  const filterContainer = document.getElementById('category-filter');
  filterContainer.innerHTML =
    '<button class="cat-btn active" data-cat="all">All</button>' +
    categories.map(c =>
      `<button class="cat-btn" data-cat="${c.id}">${esc(c.name)}</button>`
    ).join('');

  // Bind filter click events
  filterContainer.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterContainer.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;

      document.querySelectorAll('.gallery-item').forEach(item => {
        item.classList.toggle(
          'hidden',
          cat !== 'all' && !item.dataset.category.toLowerCase().includes(cat)
        );
      });
    });
  });

  // Build gallery grid
  const grid = document.getElementById('gallery-grid');
  if (!paintings.length) {
    grid.innerHTML = '<p style="color:var(--grey);text-align:center;padding:3rem">No portraits yet.</p>';
    return;
  }

  grid.innerHTML = paintings.map(p => {
    const catString = (p.categories || []).join(' ').toLowerCase();
    return `
      <div class="gallery-item reveal" data-category="${catString}" onclick="openLightbox(this)">
        <img src="${p.image}" alt="${esc(p.title)}" loading="lazy">
        <div class="gallery-overlay">
          <h4>${esc(p.title)}</h4>
          <span class="gmeta">${esc(p.medium)}</span>
        </div>
      </div>`;
  }).join('');

  // Observe new elements for scroll reveal
  grid.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}


// ── SCROLL REVEAL ──
const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 60);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });


// ── LIGHTBOX ──
function openLightbox(card) {
  const img     = card.querySelector('img');
  const overlay = card.querySelector('.gallery-overlay');
  const title   = overlay ? overlay.querySelector('h4') : null;
  const meta    = overlay ? overlay.querySelector('.gmeta') : null;

  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox-title').textContent = title ? title.textContent : '';
  document.getElementById('lightbox-meta').textContent  = meta ? meta.textContent : '';
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(e) {
  if (e.target === document.getElementById('lightbox') || e.target.classList.contains('lightbox-close')) {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.getElementById('lightbox').classList.remove('active');
    document.body.style.overflow = '';
  }
});


// ── NAV SCROLL EFFECT ──
window.addEventListener('scroll', () => {
  document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 50);
});


// ── MOBILE NAV ──
function toggleMobileNav() {
  document.getElementById('mobileNav').classList.toggle('open');
}


// ── PRELOADER ──
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelector('.preloader').classList.add('hidden');
  }, 2500);
});


// ── INIT ──
applySettings();
renderGallery();
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
