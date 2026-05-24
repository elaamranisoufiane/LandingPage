// ============================================================
// Nike Sportswear Landing Page — Main JavaScript
// WhatsApp ordering, product grid, quick-view modal, animations
// ============================================================

// ─── CONFIG ─────────────────────────────────────────────────
// ⚠️  CHANGE THIS to the seller's WhatsApp number (with country code, no + or spaces)
const SELLER_WHATSAPP = '212780389734'; // Example: Morocco +212 6 00 00 00 00

// ─── PRODUCT DATA ───────────────────────────────────────────
const PRODUCTS = [
  {
    id: 'polo-olive',
    name: 'Quarter-Zip Polo',
    color: 'Olive Green',
    colorHex: '#8E9E7C',
    price: 65,
    badge: 'hot',
    image: 'assets/polo-olive.png',
  },
  {
    id: 'polo-black',
    name: 'Quarter-Zip Polo',
    color: 'Jet Black',
    colorHex: '#1a1a1a',
    price: 65,
    badge: 'new',
    image: 'assets/polo-black.png',
  },
  {
    id: 'polo-white',
    name: 'Quarter-Zip Polo',
    color: 'Pure White',
    colorHex: '#f0ece4',
    price: 65,
    badge: null,
    image: 'assets/polo-white.png',
  },
  {
    id: 'polo-grey',
    name: 'Quarter-Zip Polo',
    color: 'Charcoal Grey',
    colorHex: '#6b6b6b',
    price: 65,
    badge: null,
    image: 'assets/polo-grey.png',
  },
  {
    id: 'polo-blue',
    name: 'Quarter-Zip Polo',
    color: 'Steel Blue',
    colorHex: '#4a7c9b',
    price: 65,
    badge: 'new',
    image: 'assets/polo-blue.png',
  },
];

const SIZES = ['S', 'M', 'L', 'XL', 'XXL'];

// WhatsApp SVG icon
const WHATSAPP_SVG = `<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

// ─── WHATSAPP REDIRECT ──────────────────────────────────────
function orderViaWhatsApp(product, size, pageUrl) {
  const message = `Bonjour 👋,

Je suis intéressé(e) par :

🛍️ *${product.name}*
🎨 Couleur : ${product.color}
📏 Taille : ${size}
💰 Prix : ${product.price} DH

🔗 Lien de la page : ${pageUrl}

Merci de me confirmer la disponibilité et les détails de livraison. 🙏`;

  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${SELLER_WHATSAPP}?text=${encodedMessage}`;
  window.open(url, '_blank');
}

// ─── RENDER PRODUCT CARDS ───────────────────────────────────
function renderProducts() {
  const grid = document.getElementById('products-grid');
  if (!grid) return;

  // Alternate reveal directions for visual variety
  const revealClasses = ['reveal', 'reveal-left', 'reveal-right', 'reveal-scale', 'reveal-rotate'];

  grid.innerHTML = PRODUCTS.map((product, idx) => {
    const badgeHTML = product.badge
      ? `<span class="product-badge ${product.badge}">${product.badge === 'new' ? 'New' : '🔥 Popular'}</span>`
      : '';

    const colorDotsHTML = PRODUCTS.map(p =>
      `<span class="color-dot${p.id === product.id ? ' active' : ''}" style="background:${p.colorHex};" title="${p.color}" data-product-id="${p.id}"></span>`
    ).join('');

    const sizeBtnsHTML = SIZES.map(s =>
      `<button class="size-btn${s === 'M' ? ' active' : ''}" data-size="${s}">${s}</button>`
    ).join('');

    const revealClass = revealClasses[idx % revealClasses.length];

    return `
      <div class="product-card ${revealClass}" data-product-id="${product.id}" style="transition-delay: ${idx * 0.08}s">
        <div class="product-img scroll-zoom">
          <img src="${product.image}" alt="Nike ${product.name} — ${product.color}" loading="lazy" />
          ${badgeHTML}
          <button class="product-quick-view" data-product-id="${product.id}">Quick View</button>
        </div>
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-variant">${product.color} — Waffle Knit</p>
          <div class="product-colors">${colorDotsHTML}</div>
          <div class="product-sizes">${sizeBtnsHTML}</div>
          <div class="product-footer">
            <span class="product-price">${product.price} DH</span>
            <button class="btn-whatsapp" data-product-id="${product.id}">
              ${WHATSAPP_SVG}
              Order
            </button>
          </div>
        </div>
      </div>`;
  }).join('');

  attachCardEvents();
  initAllScrollAnimations();
}

// ─── CARD EVENTS ────────────────────────────────────────────
function attachCardEvents() {
  // Size buttons
  document.querySelectorAll('.product-card .size-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.product-card');
      card.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    });
  });

  // Color dots
  document.querySelectorAll('.product-card .color-dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      const targetId = dot.dataset.productId;
      const targetCard = document.querySelector(`.product-card[data-product-id="${targetId}"]`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        targetCard.style.boxShadow = '0 0 0 2px var(--accent), 0 16px 48px rgba(0,0,0,0.3)';
        setTimeout(() => { targetCard.style.boxShadow = ''; }, 1500);
      }
    });
  });

  // WhatsApp order buttons
  document.querySelectorAll('.product-card .btn-whatsapp').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = btn.closest('.product-card');
      const productId = card.dataset.productId;
      const product = PRODUCTS.find(p => p.id === productId);
      const activeSize = card.querySelector('.size-btn.active');
      const size = activeSize ? activeSize.dataset.size : 'M';
      orderViaWhatsApp(product, size, window.location.href);
    });
  });

  // Quick view buttons
  document.querySelectorAll('.product-quick-view').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openModal(btn.dataset.productId);
    });
  });

  // Clicking card opens modal
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      openModal(card.dataset.productId);
    });
  });
}

// ─── MODAL ──────────────────────────────────────────────────
let modalState = { productId: null, size: 'M', colorId: null };

function openModal(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  modalState.productId = productId;
  modalState.colorId = productId;
  modalState.size = 'M';

  const overlay = document.getElementById('modal-overlay');
  const img = document.getElementById('modal-img');
  const title = document.getElementById('modal-title');
  const price = document.getElementById('modal-price');

  img.src = product.image;
  img.alt = `Nike ${product.name} — ${product.color}`;
  title.textContent = `${product.name} — ${product.color}`;
  price.textContent = `${product.price} DH`;

  const colorsContainer = document.getElementById('modal-colors');
  colorsContainer.innerHTML = PRODUCTS.map(p =>
    `<span class="modal-color-dot${p.id === productId ? ' active' : ''}" style="background:${p.colorHex};" data-color="${p.id}" title="${p.color}"></span>`
  ).join('');

  colorsContainer.querySelectorAll('.modal-color-dot').forEach(dot => {
    dot.addEventListener('click', () => {
      const newProduct = PRODUCTS.find(pp => pp.id === dot.dataset.color);
      if (!newProduct) return;
      modalState.colorId = newProduct.id;
      img.src = newProduct.image;
      img.alt = `Nike ${newProduct.name} — ${newProduct.color}`;
      title.textContent = `${newProduct.name} — ${newProduct.color}`;
      colorsContainer.querySelectorAll('.modal-color-dot').forEach(d => d.classList.remove('active'));
      dot.classList.add('active');
    });
  });

  document.querySelectorAll('#modal-sizes .modal-size-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.size === 'M');
  });

  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal-overlay').classList.remove('active');
  document.body.style.overflow = '';
}

document.querySelectorAll('#modal-sizes .modal-size-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#modal-sizes .modal-size-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    modalState.size = btn.dataset.size;
  });
});

document.getElementById('modal-order-btn').addEventListener('click', () => {
  const product = PRODUCTS.find(p => p.id === modalState.colorId) || PRODUCTS.find(p => p.id === modalState.productId);
  if (product) orderViaWhatsApp(product, modalState.size, window.location.href);
});

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// ─── HEADER SCROLL EFFECT ───────────────────────────────────
const header = document.getElementById('header');

// ═══════════════════════════════════════════════════════════════
// ═══ SCROLL ANIMATIONS ENGINE ═══════════════════════════════
// ═══════════════════════════════════════════════════════════════

// ─── 1. SCROLL PROGRESS BAR ────────────────────────────────
function updateScrollProgress() {
  const scrollProgress = document.getElementById('scroll-progress');
  if (!scrollProgress) return;
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgress.style.width = progress + '%';
}

// ─── 2. SCROLL REVEAL (Intersection Observer) ──────────────
function initScrollReveal() {
  const revealSelectors = '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate, .reveal-blur, .section-divider, .float-decor, .stagger-grid';

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll(revealSelectors).forEach(el => {
    if (!el.classList.contains('visible')) {
      observer.observe(el);
    }
  });
}

// ─── 3. TEXT SPLIT LINE ANIMATION ──────────────────────────
function initTextSplitLines() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger each line
        const lines = entry.target.querySelectorAll ?
          [entry.target] :
          [entry.target];

        // If the element itself is a text-split-line
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.text-split-line').forEach((line, i) => {
    const inner = line.querySelector('.split-inner');
    if (inner) {
      inner.style.transitionDelay = `${i * 0.15 + 0.3}s`;
    }
    observer.observe(line);
  });
}

// ─── 4. CHARACTER-BY-CHARACTER ANIMATION ───────────────────
function initCharAnimation() {
  const elements = document.querySelectorAll('[data-chars]');

  elements.forEach(el => {
    const text = el.textContent;
    el.innerHTML = '';

    // Wrap each character in a span
    [...text].forEach((char, i) => {
      const span = document.createElement('span');
      span.classList.add('text-char');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.transitionDelay = `${i * 0.03}s`;
      el.appendChild(span);
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.querySelectorAll('.text-char').forEach(ch => {
          ch.classList.add('visible');
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  elements.forEach(el => observer.observe(el));
}

// ─── 5. COUNTER ANIMATION ──────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('.counter-value');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const suffix = el.dataset.suffix || '';
        const duration = 1500;
        const startTime = performance.now();

        function updateCounter(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);

          el.textContent = current + suffix;

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          }
        }

        requestAnimationFrame(updateCounter);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ─── 6. PARALLAX ON SCROLL ─────────────────────────────────
function initParallax() {
  const parallaxElements = document.querySelectorAll('.parallax-element');
  if (parallaxElements.length === 0) return;

  function updateParallax() {
    const scrollY = window.scrollY;

    parallaxElements.forEach(el => {
      const speed = parseFloat(el.dataset.speed) || 0.05;
      const rect = el.closest('.parallax-container').getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const viewCenterY = window.innerHeight / 2;
      const offset = (centerY - viewCenterY) * speed;

      el.style.transform = `translateY(${offset}px)`;
    });
  }

  window.addEventListener('scroll', updateParallax, { passive: true });
  updateParallax();
}

// ─── 7. IMAGE ZOOM ON SCROLL ───────────────────────────────
function initScrollZoom() {
  const zoomElements = document.querySelectorAll('.scroll-zoom img');
  if (zoomElements.length === 0) return;

  function updateZoom() {
    zoomElements.forEach(img => {
      const container = img.closest('.scroll-zoom');
      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // How far through the viewport is this element (0 = top, 1 = bottom)
      const progress = 1 - (rect.top / windowHeight);
      const clampedProgress = Math.max(0, Math.min(progress, 1.5));

      // Scale from 1.0 to 1.08 as it scrolls into view
      const scale = 1 + clampedProgress * 0.06;
      img.style.transform = `scale(${scale})`;
    });
  }

  window.addEventListener('scroll', updateZoom, { passive: true });
  updateZoom();
}

// ─── 8. FEATURES BAR SLIDE-IN ──────────────────────────────
function initFeaturesSlideIn() {
  const featureItems = document.querySelectorAll('.feature-item');
  if (featureItems.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Stagger the slide-in
        const items = entry.target.closest('.features-grid')?.querySelectorAll('.feature-item') || [entry.target];
        items.forEach((item, i) => {
          setTimeout(() => {
            item.classList.add('slide-in');
          }, i * 120);
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  // Observe only the first item to trigger all
  if (featureItems[0]) {
    observer.observe(featureItems[0]);
  }
}

// ─── 9. REVIEW CARD VISIBLE STATE (for quote mark animation) ──
function initReviewCards() {
  const cards = document.querySelectorAll('.review-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        // Small delay for the quote mark to appear after the card
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, 400);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  cards.forEach(c => observer.observe(c));
}

// ─── 10. SMOOTH TILT ON PRODUCT CARDS (mouse-based) ────────
function initCardTilt() {
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -3;
      const rotateY = ((x - centerX) / centerX) * 3;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// ─── MOBILE NAV TOGGLE ─────────────────────────────────────
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navToggle.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ─── SMOOTH SCROLL ─────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (targetId === '#') return;
    const target = document.querySelector(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ─── MASTER SCROLL HANDLER ─────────────────────────────────
let ticking = false;

function onScroll() {
  if (!ticking) {
    requestAnimationFrame(() => {
      updateScrollProgress();
      header.classList.toggle('scrolled', window.scrollY > 60);
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener('scroll', onScroll, { passive: true });

// ─── INIT ALL SCROLL ANIMATIONS ────────────────────────────
function initAllScrollAnimations() {
  initScrollReveal();
  initTextSplitLines();
  initCharAnimation();
  initCounters();
  initParallax();
  initScrollZoom();
  initFeaturesSlideIn();
  initReviewCards();
  initCardTilt();
}

// ─── INIT ───────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  // initAllScrollAnimations is called inside renderProducts
  // after cards are injected into the DOM
});
