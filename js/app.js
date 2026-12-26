// ==================== MULTI-CURRENCY PRICING ENGINE ====================
const CURRENCY_CONFIG = {
  EUR: {
    code: 'EUR',
    symbol: '€',
    name: 'EUR (€)',
    flag: '🇪🇺',
    taxNoteShort: 'exclude applicable VAT in respective locations.',
    taxNoteLong: 'exclude applicable Value Added Tax (VAT) or local sales taxes based on your billing country.',
    modalTaxNote: 'Direct invoice via MonVogo Ventures Inc. All prices exclude applicable VAT/taxes. We use your details only to answer you.',
    pTrial: '0 €',
    p1Year: '4.490 €',
    p1YearDiscounted: '4.040 €',
    btn1Year: 'Get Started (4.490 €)',
    pTenant: '14.990 €',
    pTenantDiscounted: '13.490 €',
    pTenantFormula: 'Unlimited Sites · Architecture Consulting Included',
    btnTenant: 'Order Tenant License (14.990 €)',
    calcPpmAnnual: 4490,
    formatMoney: (n) => n.toLocaleString('de-DE') + ' €'
  },
  USD: {
    code: 'USD',
    symbol: '$',
    name: 'USD ($)',
    flag: '🇺🇸',
    taxNoteShort: 'exclude applicable sales tax based on state/country.',
    taxNoteLong: 'exclude applicable state sales tax or local taxes based on your billing address.',
    modalTaxNote: 'Direct invoice via MonVogo Ventures Inc. All prices exclude applicable sales taxes. We use your details only to answer you.',
    pTrial: '$0',
    p1Year: '$4,990',
    p1YearDiscounted: '$4,490',
    btn1Year: 'Get Started ($4,990)',
    pTenant: '$17,500',
    pTenantDiscounted: '$15,750',
    pTenantFormula: 'Unlimited Sites · Architecture Consulting Included',
    btnTenant: 'Order Tenant License ($17,500)',
    calcPpmAnnual: 4990,
    formatMoney: (n) => '$' + n.toLocaleString('en-US')
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    name: 'GBP (£)',
    flag: '🇬🇧',
    taxNoteShort: 'exclude applicable UK VAT.',
    taxNoteLong: 'exclude applicable UK Value Added Tax (VAT).',
    modalTaxNote: 'Direct invoice via MonVogo Ventures Inc. All prices exclude applicable VAT. We use your details only to answer you.',
    pTrial: '£0',
    p1Year: '£3,790',
    p1YearDiscounted: '£3,410',
    btn1Year: 'Get Started (£3,790)',
    pTenant: '£12,900',
    pTenantDiscounted: '£11,610',
    pTenantFormula: 'Unlimited Sites · Architecture Consulting Included',
    btnTenant: 'Order Tenant License (£12,900)',
    calcPpmAnnual: 3790,
    formatMoney: (n) => '£' + n.toLocaleString('en-GB')
  },
  AUD: {
    code: 'AUD',
    symbol: 'A$',
    name: 'AUD (A$)',
    flag: '🇦🇺',
    taxNoteShort: 'exclude applicable GST in Australia/NZ.',
    taxNoteLong: 'exclude applicable Goods and Services Tax (GST) or regional taxes.',
    modalTaxNote: 'Direct invoice via MonVogo Ventures Inc. All prices exclude applicable GST/taxes. We use your details only to answer you.',
    pTrial: 'A$0',
    p1Year: 'A$7,490',
    p1YearDiscounted: 'A$6,740',
    btn1Year: 'Get Started (A$7,490)',
    pTenant: 'A$26,900',
    pTenantDiscounted: 'A$24,210',
    pTenantFormula: 'Unlimited Sites · Architecture Consulting Included',
    btnTenant: 'Order Tenant License (A$26,900)',
    calcPpmAnnual: 7490,
    formatMoney: (n) => 'A$' + n.toLocaleString('en-AU')
  },
  CAD: {
    code: 'CAD',
    symbol: 'C$',
    name: 'CAD (C$)',
    flag: '🇨🇦',
    taxNoteShort: 'exclude applicable GST/HST/QST by province.',
    taxNoteLong: 'exclude applicable GST, HST, or provincial sales taxes based on your Canadian location.',
    modalTaxNote: 'Direct invoice via MonVogo Ventures Inc. All prices exclude applicable GST/HST/QST. We use your details only to answer you.',
    pTrial: 'C$0',
    p1Year: 'C$6,990',
    p1YearDiscounted: 'C$6,290',
    btn1Year: 'Get Started (C$6,990)',
    pTenant: 'C$24,900',
    pTenantDiscounted: 'C$22,410',
    pTenantFormula: 'Unlimited Sites · Architecture Consulting Included',
    btnTenant: 'Order Tenant License (C$24,900)',
    calcPpmAnnual: 6990,
    formatMoney: (n) => 'C$' + n.toLocaleString('en-CA')
  },
  CHF: {
    code: 'CHF',
    symbol: 'CHF',
    name: 'CHF (CHF)',
    flag: '🇨🇭',
    taxNoteShort: 'exclude applicable Swiss VAT (MWST).',
    taxNoteLong: 'exclude applicable Swiss Value Added Tax (MWST).',
    modalTaxNote: 'Direct invoice via MonVogo Ventures Inc. All prices exclude applicable Swiss VAT. We use your details only to answer you.',
    pTrial: 'CHF 0',
    p1Year: 'CHF 4,190',
    p1YearDiscounted: 'CHF 3,770',
    btn1Year: 'Get Started (CHF 4,190)',
    pTenant: 'CHF 14,900',
    pTenantDiscounted: 'CHF 13,410',
    pTenantFormula: 'Unlimited Sites · Architecture Consulting Included',
    btnTenant: 'Order Tenant License (CHF 14,900)',
    calcPpmAnnual: 4190,
    formatMoney: (n) => 'CHF ' + n.toLocaleString('de-CH')
  }
};

window.currentPpmCurrency = 'EUR';

function detectUserCurrency() {
  try {
    const saved = localStorage.getItem('ppm_currency');
    if (saved && CURRENCY_CONFIG[saved]) return saved;
  } catch (e) {}

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.startsWith('Australia/') || tz.startsWith('Pacific/Guam') || tz === 'Australia/Lord_Howe') return 'AUD';
    if (tz === 'Europe/London' || tz === 'Europe/Belfast' || tz === 'Europe/Jersey' || tz === 'Europe/Guernsey' || tz === 'Europe/Isle_of_Man') return 'GBP';
    if (tz === 'Europe/Zurich') return 'CHF';
    if (tz.startsWith('Canada/') || tz === 'America/Toronto' || tz === 'America/Vancouver' || tz === 'America/Montreal' || tz === 'America/Edmonton' || tz === 'America/Halifax' || tz === 'America/Winnipeg' || tz === 'America/Regina' || tz === 'America/St_Johns' || tz === 'America/Calgary') return 'CAD';
    if (tz.startsWith('America/')) return 'USD';
    
    const euroTimezones = [
      'Europe/Berlin', 'Europe/Paris', 'Europe/Madrid', 'Europe/Rome', 'Europe/Amsterdam',
      'Europe/Brussels', 'Europe/Vienna', 'Europe/Dublin', 'Europe/Lisbon', 'Europe/Helsinki',
      'Europe/Athens', 'Europe/Luxembourg', 'Europe/Tallinn', 'Europe/Riga', 'Europe/Vilnius',
      'Europe/Bratislava', 'Europe/Ljubljana', 'Europe/Nicosia', 'Europe/Malta', 'Europe/Zagreb'
    ];
    if (euroTimezones.includes(tz)) return 'EUR';
    if (tz.startsWith('Europe/')) return 'EUR';
  } catch (e) {}

  try {
    const lang = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    if (lang.endsWith('-au')) return 'AUD';
    if (lang.endsWith('-ca')) return 'CAD';
    if (lang.endsWith('-gb')) return 'GBP';
    if (lang.endsWith('-ch')) return 'CHF';
    if (lang.endsWith('-us')) return 'USD';
    if (lang.startsWith('de') || lang.startsWith('fr') || lang.startsWith('es') || lang.startsWith('it') || lang.startsWith('nl')) return 'EUR';
  } catch (e) {}

  return 'USD';
}

window.setCurrency = function(code) {
  if (!CURRENCY_CONFIG[code]) return;
  try {
    localStorage.setItem('ppm_currency', code);
  } catch (e) {}

  window.currentPpmCurrency = code;
  applyCurrency(code);
};

function applyCurrency(code) {
  const c = CURRENCY_CONFIG[code] || CURRENCY_CONFIG.EUR;
  
  // 1. Update switcher buttons
  document.querySelectorAll('[data-currency]').forEach(btn => {
    const isSelected = btn.getAttribute('data-currency') === code;
    if (isSelected) {
      btn.className = 'currency-btn px-3 py-1.5 rounded-lg transition-all cursor-pointer bg-blue-600 text-white font-bold shadow-xs';
      btn.setAttribute('aria-pressed', 'true');
    } else {
      btn.className = 'currency-btn px-3 py-1.5 rounded-lg transition-all cursor-pointer text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-700 font-semibold';
      btn.setAttribute('aria-pressed', 'false');
    }
  });

  // 2. Update dynamic text targets
  document.querySelectorAll('[data-curr-target]').forEach(el => {
    const targetKey = el.getAttribute('data-curr-target');
    if (c[targetKey] !== undefined) {
      el.textContent = c[targetKey];
    }
  });

  // 3. Update tax note elements
  document.querySelectorAll('[data-curr="tax-note-short"]').forEach(el => {
    el.textContent = c.taxNoteShort;
  });
  document.querySelectorAll('[data-curr="tax-note-long"]').forEach(el => {
    el.textContent = c.taxNoteLong;
  });
  document.querySelectorAll('[data-curr="name"]').forEach(el => {
    el.textContent = c.name;
  });

  // 5. Update contact modal plan dropdown option labels
  document.querySelectorAll('#modal-plan-select, select[name="role"]').forEach(planSelect => {
    const optTrial = planSelect.querySelector('option[value="trial"]');
    if (optTrial) optTrial.textContent = 'Free Evaluation (10% off the first year)';
    const opt1Year = planSelect.querySelector('option[value="1year"]');
    if (opt1Year) opt1Year.textContent = `PPM Compass Site License (${c.p1Year}/yr · ${c.p1YearDiscounted}/yr first year with a trial by 31 March 2027)`;
    const optMultiYear = planSelect.querySelector('option[value="multiyear"], option[value="3year"]');
    if (optMultiYear) optMultiYear.textContent = 'Multi-Year Options / Custom Discussion';
    const optTenant = planSelect.querySelector('option[value="tenant"]');
    if (optTenant) optTenant.textContent = `Multi-Site Tenant (${c.pTenant}/yr · ${c.pTenantDiscounted}/yr first year with a trial by 31 March 2027)`;
  });

  document.querySelectorAll('#form-status').forEach(statusEl => {
    statusEl.innerHTML = `🔒 Fixed transparent pricing. Start a trial by 31 March 2027 for 10% off the first year. ${c.modalTaxNote}`;
  });

  // 6. Update ROI savings calculator
  if (typeof window.updateRoiCalculator === 'function') {
    window.updateRoiCalculator();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize detected or stored currency
  const detectedCurrency = detectUserCurrency();
  window.setCurrency(detectedCurrency);

  // --- 1. Interactive ROI / Power Apps Licensing Savings Calculator ---
  const usersSlider = document.getElementById('calc-users');
  const priceSlider = document.getElementById('calc-price');

  window.updateRoiCalculator = function() {
    if (!usersSlider || !priceSlider) return;
    const curr = CURRENCY_CONFIG[window.currentPpmCurrency] || CURRENCY_CONFIG.EUR;
    const users = parseInt(usersSlider.value, 10);
    const price = parseInt(priceSlider.value, 10);
    const perUser = users * price * 12;
    const diff = perUser - curr.calcPpmAnnual;
    const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    set('calc-users-val', users);
    set('calc-price-val', curr.formatMoney(price));
    set('calc-per-user', curr.formatMoney(perUser));
    set('calc-ppm-annual', curr.formatMoney(curr.calcPpmAnnual));
    set('calc-diff-label', diff >= 0 ? 'PPM Compass costs less by' : 'The licence per user costs less by');
    set('calc-diff', curr.formatMoney(Math.abs(diff)));
    set('calc-even', 'At this price, PPM Compass costs less from ' + (Math.floor(curr.calcPpmAnnual / (price * 12)) + 1) + ' people.');
  };

  if (usersSlider && priceSlider) {
    usersSlider.addEventListener('input', window.updateRoiCalculator);
    priceSlider.addEventListener('input', window.updateRoiCalculator);
    window.updateRoiCalculator();
  }

  // --- 2. FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');
    const icon = item.querySelector('.faq-icon');

    if (trigger && content) {
      trigger.addEventListener('click', () => {
        const isOpen = !content.classList.contains('hidden');
        // Close all others
        faqItems.forEach(other => {
          const c = other.querySelector('.faq-content');
          const ic = other.querySelector('.faq-icon');
          if (c) c.classList.add('hidden');
          if (ic) ic.style.transform = 'rotate(0deg)';
        });

        if (!isOpen) {
          content.classList.remove('hidden');
          if (icon) icon.style.transform = 'rotate(180deg)';
        }
      });
    }
  });

  // --- 3. Smooth Anchor Links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // --- 4. Mobile Menu & Nav Dropdowns ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Support click/tap toggle for desktop dropdowns (helpful for touchscreen laptops or keyboards)
  const navDropdowns = document.querySelectorAll('.nav-dropdown');
  navDropdowns.forEach(dropdown => {
    const btn = dropdown.querySelector('.nav-dropdown-btn');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.contains('is-open');
        navDropdowns.forEach(d => d.classList.remove('is-open'));
        if (!isOpen) {
          dropdown.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
        } else {
          btn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });

  // Close dropdowns on outside click or escape
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-dropdown')) {
      navDropdowns.forEach(d => {
        d.classList.remove('is-open');
        const btn = d.querySelector('.nav-dropdown-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      navDropdowns.forEach(d => {
        d.classList.remove('is-open');
        const btn = d.querySelector('.nav-dropdown-btn');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    }
  });

  // --- 5. Clean Professional Light Theme (Dark mode disabled) ---
  try {
    localStorage.removeItem('ppm_theme');
    document.documentElement.classList.remove('dark');
  } catch (e) {}

  // --- 6. Hero Message Carousel / Swiper ---
  initHeroSlider();


  // --- 7. Modern Mouse Movement Tracker Trail ---
  initMouseTracker();
});

/**
 * Modern Mouse Movement Tracker Trail
 * - High-tech ambient cursor glow that softly tracks the pointer
 * - Delicate micro-particle particle & ribbon trail that swiftly dissolves (under 300ms)
 * - Zero interference with reading: completely transparent and vanishes when cursor pauses
 * - Zero click interference: pointer-events: none
 * - Battery & CPU friendly: pauses requestAnimationFrame when cursor is stationary
 * - Automatically disabled on touch-only devices and if prefers-reduced-motion is set
 */
function initMouseTracker() {
  // Accessibility check
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  // Ignore small touch-first devices
  if ('ontouchstart' in window && window.innerWidth < 1024) {
    return;
  }

  // 1. Ambient Glow Element
  let ambientGlow = document.getElementById('ambient-cursor-glow');
  if (!ambientGlow) {
    ambientGlow = document.createElement('div');
    ambientGlow.id = 'ambient-cursor-glow';
    ambientGlow.className = 'ambient-cursor-glow';
    ambientGlow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ambientGlow);
  }

  // 2. Micro-Trail Canvas
  let canvas = document.getElementById('cursor-trail-canvas');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'cursor-trail-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(canvas);
  }

  const ctx = canvas.getContext('2d');
  let dpr = window.devicePixelRatio || 1;

  function resizeCanvas() {
    dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });

  // Coordinates & State
  let mouseX = -9999;
  let mouseY = -9999;
  let glowX = -9999;
  let glowY = -9999;
  let isMouseInside = false;
  let animId = null;
  let lastMoveTime = 0;
  const points = [];
  const MAX_AGE = 18; // ~300ms at 60fps - quick graceful dissolve so text reading is undisturbed

  function addPoint(x, y) {
    const last = points[points.length - 1];
    if (last) {
      const dx = x - last.x;
      const dy = y - last.y;
      if (dx * dx + dy * dy < 16) return; // at least 4px away to prevent clustering
    }
    points.push({
      x,
      y,
      age: 0,
      radius: 2.8
    });
  }

  function renderLoop() {
    // 1. Smoothly interpolate ambient glow position (gentle lag for organic fluidity)
    if (isMouseInside && mouseX > -1000) {
      if (glowX === -9999) {
        glowX = mouseX;
        glowY = mouseY;
      } else {
        glowX += (mouseX - glowX) * 0.15;
        glowY += (mouseY - glowY) * 0.15;
      }
      ambientGlow.style.transform = `translate3d(${glowX - 180}px, ${glowY - 180}px, 0)`;
      ambientGlow.style.opacity = '1';
    } else {
      ambientGlow.style.opacity = '0';
    }

    // 2. Render particle trail on canvas
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    const isDark = document.documentElement.classList.contains('dark');
    const rgb = isDark ? '99, 102, 241' : '37, 99, 235'; // Indigo in dark mode, vibrant blue in light mode

    if (points.length > 1) {
      // Connect points with a subtle luminous line beam
      for (let i = 1; i < points.length; i++) {
        const p1 = points[i - 1];
        const p2 = points[i];
        const avgAge = (p1.age + p2.age) / 2;
        const alpha = Math.max(0, (1 - avgAge / MAX_AGE) * 0.22);

        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = `rgba(${rgb}, ${alpha})`;
        ctx.lineWidth = Math.max(0.4, (1 - avgAge / MAX_AGE) * 2.2);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.stroke();
      }
    }

    // Draw small delicate dots at vertices
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const life = 1 - p.age / MAX_AGE;
      const alpha = Math.max(0, life * 0.45);
      const r = Math.max(0.6, life * p.radius);

      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
      ctx.fill();

      p.age++;
    }

    // Remove expired points
    while (points.length > 0 && points[0].age >= MAX_AGE) {
      points.shift();
    }

    // Continue loop if points remain or mouse recently moved
    const now = performance.now();
    const isMovingRecently = (now - lastMoveTime) < 500;

    if (points.length > 0 || isMovingRecently) {
      animId = requestAnimationFrame(renderLoop);
    } else {
      // Clean up completely when idle: zero CPU consumption
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      animId = null;
    }
  }

  function startLoopIfNeeded() {
    if (!animId) {
      animId = requestAnimationFrame(renderLoop);
    }
  }

  // Pointer Movement Handlers
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    isMouseInside = true;
    lastMoveTime = performance.now();
    addPoint(mouseX, mouseY);
    startLoopIfNeeded();
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    isMouseInside = false;
    mouseX = -9999;
    mouseY = -9999;
    ambientGlow.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    isMouseInside = true;
  });
}

/**
 * Hero Message Carousel / Swiper
 * - Smooth 3-message rotating ticker with manual controls and touch gestures
 * - Seamless auto-advance every 6.5s, pauses on hover / touch
 * - Left/Right arrows, active indicator pills, keyboard navigation
 */
function initHeroSlider() {
  const track = document.getElementById('hero-track');
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const prevBtn = document.getElementById('hero-prev-btn');
  const nextBtn = document.getElementById('hero-next-btn');
  const sliderContainer = document.getElementById('hero-slider');

  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  let autoplayTimer = null;
  const autoplayDelay = 5000;

  function updateSlider(index) {
    currentIndex = (index + totalSlides) % totalSlides;
    if (track) {
      track.style.transition = 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
    }

    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.className = 'hero-dot group flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer bg-blue-600 text-white shadow-xs';
      } else {
        dot.className = 'hero-dot group flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-300 dark:hover:bg-slate-700';
      }
    });
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(() => {
      updateSlider(currentIndex + 1);
    }, autoplayDelay);
  }

  function stopAutoplay() {
    if (autoplayTimer) {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }
  }

  dots.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
      updateSlider(idx);
      startAutoplay();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      updateSlider(currentIndex - 1);
      startAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      updateSlider(currentIndex + 1);
      startAutoplay();
    });
  }

  // Touch Swipe for Mobile & Tablet
  let touchStartX = 0;
  let touchEndX = 0;

  if (sliderContainer) {
    sliderContainer.addEventListener('mouseenter', stopAutoplay);
    sliderContainer.addEventListener('mouseleave', startAutoplay);
    sliderContainer.addEventListener('focusin', stopAutoplay);
    sliderContainer.addEventListener('focusout', startAutoplay);

    sliderContainer.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
      stopAutoplay();
    }, { passive: true });

    sliderContainer.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          updateSlider(currentIndex + 1);
        } else {
          updateSlider(currentIndex - 1);
        }
      }
      startAutoplay();
    }, { passive: true });
  }

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (sliderContainer && sliderContainer.contains(document.activeElement)) {
      if (e.key === 'ArrowLeft') {
        updateSlider(currentIndex - 1);
        startAutoplay();
      } else if (e.key === 'ArrowRight') {
        updateSlider(currentIndex + 1);
        startAutoplay();
      }
    }
  });

  // Start autoplay
  startAutoplay();
}

// --- 8. Reusable Contact / Evaluation / Order Modal Controller ---
function updateModalTexts(targetKey, context) {
  const modal = document.getElementById('contact-modal');
  if (!modal) return;
  const modalTitle = document.getElementById('modal-title') || modal.querySelector('h3');
  const modalSubtitle = document.getElementById('modal-subtitle') || modal.querySelector('p');
  const submitBtn = document.getElementById('modal-submit-btn') || modal.querySelector('button[type="submit"]');

  const key = (targetKey || '').toLowerCase();
  const ctx = (context || '').toLowerCase();

  // 1. General Contact / Message (from footer, about, general query)
  if (key === 'general' || key === 'contact' || key === 'other' || ctx.includes('contact') || ctx.includes('about')) {
    if (modalTitle) modalTitle.textContent = 'Get in Touch';
    if (modalSubtitle) modalSubtitle.textContent = 'Have questions about PPM Compass 360 or need assistance? We typically reply within 24 hours.';
    if (submitBtn) submitBtn.innerHTML = 'Send Message →';
  } 
  // 2. Free Evaluation
  else if (key === 'trial' || key.includes('eval') || ctx.includes('trial') || ctx.includes('eval')) {
    if (modalTitle) modalTitle.textContent = 'Request a Free Evaluation';
    if (modalSubtitle) modalSubtitle.textContent = 'We will email the .sppkg solution package directly to your work email within 24 hours.';
    if (submitBtn) submitBtn.innerHTML = 'Start My Free Evaluation →';
  } 
  // 2b. Budget Planner Early Adopter
  else if (key === 'budget-planner' || key.includes('budget') || ctx.includes('budget')) {
    if (modalTitle) modalTitle.textContent = 'Join Budget Planner Early Adopter Program';
    if (modalSubtitle) modalSubtitle.textContent = 'Free for early adopters who help shape the tool. We will send you the SPFx package and setup guide directly.';
    if (submitBtn) submitBtn.innerHTML = 'Get Budget Planner (.sppkg) →';
  }
  // 3. License Orders
  else if (key === '1year' || key === 'tenant' || key === 'order' || ctx.includes('order')) {
    if (modalTitle) modalTitle.textContent = 'Order PPM Compass License';
    if (modalSubtitle) modalSubtitle.textContent = 'Fixed-price direct licensing • Invoiced with 30-day money-back guarantee.';
    if (submitBtn) submitBtn.innerHTML = 'Submit License Order →';
  } 
  // 3b. Multi-Year Commitment
  else if (key === 'multiyear' || key === '3year' || ctx.includes('multi-year') || ctx.includes('multiyear')) {
    if (modalTitle) modalTitle.textContent = 'Multi-Year Options & Inquiries';
    if (modalSubtitle) modalSubtitle.textContent = 'Connect with our team to discuss multi-year agreements and long-term budget predictability.';
    if (submitBtn) submitBtn.innerHTML = 'Send Multi-Year Inquiry →';
  } 
  // 4. Partner & Consulting Program
  else if (key === 'partner' || key.includes('tier') || key.includes('walkthrough') || ctx.includes('partner') || ctx.includes('white-label')) {
    if (modalTitle) modalTitle.textContent = 'Partner & Consultant Program Inquiry';
    if (modalSubtitle) modalSubtitle.textContent = 'Connect with our team to discuss partnership options, client deployments, and advisory packages.';
    if (submitBtn) submitBtn.innerHTML = 'Submit Partner Inquiry →';
  } 
  // 5. Security & Architecture Review
  else if (key === 'security' || key.includes('ciso') || ctx.includes('security') || ctx.includes('ciso') || ctx.includes('compliance')) {
    if (modalTitle) modalTitle.textContent = 'Request Security & Architecture Review';
    if (modalSubtitle) modalSubtitle.textContent = 'Direct assistance with internal IT security reviews, zero-egress audits, architecture whitepapers, and GDPR compliance.';
    if (submitBtn) submitBtn.innerHTML = 'Request Security Review →';
  }
  // 6. Technical Support Desk
  else if (key === 'support' || key === 'tech_support' || key.includes('tech') || ctx.includes('support') || ctx.includes('help desk') || ctx.includes('ticket')) {
    if (modalTitle) modalTitle.textContent = 'Technical Support Desk';
    if (modalSubtitle) modalSubtitle.textContent = 'Direct response from our engineering desk within 24 hours.';
    if (submitBtn) submitBtn.innerHTML = 'Submit Support Ticket →';
  } 
  // Fallback (Generic, safe, friendly)
  else {
    if (modalTitle) modalTitle.textContent = 'Get in Touch';
    if (modalSubtitle) modalSubtitle.textContent = 'We typically respond within 24 hours.';
    if (submitBtn) submitBtn.innerHTML = 'Send Message →';
  }
}

window.openContactModal = function(context, plan) {
  const modal = document.getElementById('contact-modal');
  if (!modal) return;
  const subjectInput = document.getElementById('form-subject');
  const planSelect = document.getElementById('modal-plan-select') || modal.querySelector('select[name="role"]');

  if (subjectInput && context) {
    subjectInput.value = 'PPM Compass 360: ' + context;
  }

  let targetPlan = plan;
  if (!targetPlan && context) {
    const cLower = context.toLowerCase();
    if (cLower.includes('budget')) targetPlan = 'budget-planner';
    else if (cLower.includes('security') || cLower.includes('ciso') || cLower.includes('compliance')) targetPlan = 'security';
    else if (cLower.includes('trial') || cLower.includes('eval')) targetPlan = 'trial';
    else if (cLower.includes('multi-year') || cLower.includes('multiyear') || cLower.includes('3-year') || cLower.includes('3year')) targetPlan = 'multiyear';
    else if (cLower.includes('tenant')) targetPlan = 'tenant';
    else if (cLower.includes('1-year') || cLower.includes('1year') || cLower.includes('annual') || cLower.includes('site license')) targetPlan = '1year';
    else if (cLower.includes('order')) targetPlan = '1year';
    else if (cLower.includes('partner') || cLower.includes('white-label') || cLower.includes('consulting')) targetPlan = 'partner';
    else if (cLower.includes('support') || cLower.includes('help desk') || cLower.includes('ticket')) targetPlan = 'support';
    else if (cLower.includes('contact') || cLower.includes('about') || cLower.includes('footer')) targetPlan = 'general';
    else targetPlan = 'general';
  }
  if (!targetPlan) targetPlan = 'general';

  if (planSelect) {
    const options = Array.from(planSelect.options).map(o => o.value);
    if (options.includes(targetPlan)) {
      planSelect.value = targetPlan;
    } else if (targetPlan === 'general' && options.includes('other')) {
      planSelect.value = 'other';
    } else if (targetPlan === 'partner' && options.includes('tier2')) {
      planSelect.value = 'tier2';
    } else if (targetPlan === 'support' && options.includes('tech_support')) {
      planSelect.value = 'tech_support';
    } else if (targetPlan === 'security' && options.includes('security')) {
      planSelect.value = 'security';
    }
  }

  updateModalTexts(planSelect ? planSelect.value : targetPlan, context);

  modal.classList.remove('hidden');
};

window.closeContactModal = function() {
  const modal = document.getElementById('contact-modal');
  if (modal) {
    modal.classList.add('hidden');
  }
};

// Listeners for ESC, outside click, and form submit
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') window.closeContactModal();
});

document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('contact-modal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.id === 'contact-modal') window.closeContactModal();
    });
  }

  const planSelect = document.getElementById('modal-plan-select') || (modal ? modal.querySelector('select[name="role"]') : null);
  if (planSelect) {
    planSelect.addEventListener('change', () => {
      updateModalTexts(planSelect.value);
    });
  }

  const leadForm = document.getElementById('lead-form');
  if (leadForm) {
    leadForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      const statusEl = document.getElementById('form-status');
      const submitBtn = leadForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn ? submitBtn.innerHTML : 'Submit';
      
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';
      }

      try {
        const formData = new FormData(leadForm);
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });
        const result = await response.json();
        if (result.success) {
          leadForm.innerHTML = '<div class="py-8 text-center"><div class="text-3xl mb-2">🎉</div><h4 class="text-base font-bold text-slate-900 dark:text-white">Thank You!</h4><p class="text-xs text-slate-600 dark:text-slate-300 mt-1">We have received your inquiry and will be in touch within 24 hours.</p><button type="button" onclick="closeContactModal()" class="mt-4 px-5 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs cursor-pointer">Close</button></div>';
        } else {
          if (statusEl) statusEl.innerHTML = '<span class="text-rose-500">Submission error. Please try again or email us.</span>';
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
          }
        }
      } catch (err) {
        if (statusEl) statusEl.innerHTML = '<span class="text-rose-500">Network error. Please try again later.</span>';
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnText;
        }
      }
    });
  }
});

