// ══════════════════════════════════════════
//  REFLECT Eye Care & Optics — script.js
// ══════════════════════════════════════════

// ── LOADER ──────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader')?.classList.add('gone');
    // Hero entrance
    document.querySelectorAll('.anim-left, .anim-right').forEach(el => el.classList.add('in'));
    animateCounters();
  }, 900);
});

// ── TOPBAR SCROLL ────────────────────────
const topbar = document.getElementById('topbar');
window.addEventListener('scroll', () => {
  topbar?.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

// ── HAMBURGER / MOBILE NAV ───────────────
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobileNav');

hamburger?.addEventListener('click', () => {
  const open = mobileNav.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  hamburger.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
});

mobileNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    hamburger?.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  });
});

// ── STAT COUNTERS ────────────────────────
function animateCounters() {
  document.querySelectorAll('.count[data-target]').forEach(el => {
    const target = parseFloat(el.dataset.target);
    const isFloat = target % 1 !== 0;
    const duration = 1200;
    const start = performance.now();
    function tick(now) {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      el.textContent = isFloat ? (target * ease).toFixed(1) : Math.floor(target * ease);
      if (t < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

// ── SCROLL REVEAL ────────────────────────
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// ── SMOOTH ANCHORS ───────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── REVIEWS ──────────────────────────────
const reviews = [
  { quote: 'The staff explained everything clearly and helped me choose the perfect glasses.', author: 'Happy Customer' },
  { quote: 'Great selection of eyewear and very precise eye testing. Smooth experience from start to finish.', author: 'Satisfied Customer' },
  { quote: 'Friendly, professional, and not pushy. The visit felt calm and well managed.', author: 'Local Visitor' }
];

let rIdx = 0;
const rText   = document.getElementById('reviewText');
const rAuthor = document.getElementById('reviewAuthor');
const rdots   = document.querySelectorAll('.rdot');

function showReview(i) {
  rText?.classList.add('fading');
  rAuthor?.classList.add('fading');
  setTimeout(() => {
    if (rText) rText.textContent = reviews[i].quote;
    if (rAuthor) rAuthor.textContent = reviews[i].author;
    rText?.classList.remove('fading');
    rAuthor?.classList.remove('fading');
    rdots.forEach((d, idx) => d.classList.toggle('active', idx === i));
  }, 320);
}

document.getElementById('prevReview')?.addEventListener('click', () => {
  rIdx = (rIdx - 1 + reviews.length) % reviews.length;
  showReview(rIdx);
});
document.getElementById('nextReview')?.addEventListener('click', () => {
  rIdx = (rIdx + 1) % reviews.length;
  showReview(rIdx);
});
setInterval(() => { rIdx = (rIdx + 1) % reviews.length; showReview(rIdx); }, 6500);

// ── BOOKING FORM ─────────────────────────
document.getElementById('bookingForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const form = new FormData(e.target);
  const name    = (form.get('name')    || '').trim();
  const phone   = (form.get('phone')   || '').trim();
  const date    = (form.get('date')    || '').trim();
  const time    = (form.get('time')    || '').trim();
  const service = (form.get('service') || '').trim();
  const notes   = (form.get('notes')   || '').trim();
  const confirm = document.getElementById('bookingConfirm');

  if (!name || !phone || !date || !time || !service) {
    if (confirm) { confirm.style.color = '#dc2626'; confirm.textContent = 'Please complete all required fields.'; }
    return;
  }

  const msg =
    `Hi, I want to book an eye test at REFLECT Eye Care & Optics.\n` +
    `Name: ${name}\nPhone: ${phone}\nDate: ${date}\nTime: ${time}\nService: ${service}` +
    (notes ? `\nNotes: ${notes}` : '');

  if (confirm) { confirm.style.color = ''; confirm.textContent = '✓ Opening WhatsApp with your booking details…'; }
  window.open(`https://wa.me/919719600659?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  e.target.reset();
});
