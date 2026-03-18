/* =============================================
   DWEET PARIKH — PORTFOLIO JS
   Scroll reveals, nav scroll effect, mobile menu
   ============================================= */

// ---- Scroll reveal via IntersectionObserver ----
const revealEls = document.querySelectorAll(
  '.about-grid, .skill-category, .project-card, .contact-inner, .about-stats, .section-title'
);

revealEls.forEach((el, i) => {
  el.classList.add('reveal');
  // Stagger cards
  if (el.classList.contains('project-card') || el.classList.contains('skill-category')) {
    el.style.transitionDelay = `${(i % 4) * 0.1}s`;
  }
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

revealEls.forEach((el) => observer.observe(el));


// ---- Nav scroll effect ----
const nav = document.getElementById('nav');
let lastScroll = 0;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  if (currentScroll > 80) {
    nav.style.padding = '0.9rem 4rem';
  } else {
    nav.style.padding = '1.25rem 4rem';
  }

  // Hide/show nav on scroll direction
  if (currentScroll > lastScroll && currentScroll > 300) {
    nav.style.transform = 'translateY(-100%)';
  } else {
    nav.style.transform = 'translateY(0)';
  }
  lastScroll = currentScroll;
}, { passive: true });


// ---- Active nav link highlight ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${entry.target.id}`) {
            link.style.color = 'var(--text)';
          }
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((section) => sectionObserver.observe(section));


// ---- Smooth cursor dot (desktop only) ----
if (window.innerWidth > 768) {
  const cursor = document.createElement('div');
  cursor.style.cssText = `
    position: fixed;
    width: 5px;
    height: 5px;
    background: var(--accent, #c8f542);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transition: transform 0.15s ease, opacity 0.2s;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(cursor);

  const cursorRing = document.createElement('div');
  cursorRing.style.cssText = `
    position: fixed;
    width: 30px;
    height: 30px;
    border: 1px solid rgba(200,245,66,0.4);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transition: transform 0.35s ease, opacity 0.2s;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(cursorRing);

  let mouseX = 0, mouseY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top = mouseY + 'px';
    setTimeout(() => {
      cursorRing.style.left = mouseX + 'px';
      cursorRing.style.top = mouseY + 'px';
    }, 80);
  });

  // Scale up on interactive elements
  const interactives = document.querySelectorAll('a, button');
  interactives.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursorRing.style.transform = 'translate(-50%, -50%) scale(1.8)';
      cursorRing.style.borderColor = 'rgba(200,245,66,0.7)';
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.style.transform = 'translate(-50%, -50%) scale(1)';
      cursorRing.style.borderColor = 'rgba(200,245,66,0.4)';
    });
  });
}


// ---- Typed tagline animation in hero ----
const bio = document.querySelector('.hero-bio');
if (bio) {
  const originalText = bio.textContent;
  bio.textContent = '';
  let i = 0;

  function typeChar() {
    if (i < originalText.length) {
      bio.textContent += originalText[i];
      i++;
      setTimeout(typeChar, 22);
    }
  }

  // Start typing after hero name animation finishes
  setTimeout(typeChar, 1100);
}


// ---- Year in footer ----
const yearEl = document.querySelector('.footer-copy');
if (yearEl) {
  yearEl.textContent = yearEl.textContent.replace('2025', new Date().getFullYear());
}
