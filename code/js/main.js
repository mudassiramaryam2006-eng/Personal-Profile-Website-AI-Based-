// =============================================
//  MUDASSIRA MARYAM — PORTFOLIO JAVASCRIPT
//  File: js/main.js
// =============================================

// ---------- MOBILE MENU ----------
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});

function closeMenu() {
  mobileMenu.classList.remove('open');
}

// Close menu when clicking outside
document.addEventListener('click', (e) => {
  if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
    mobileMenu.classList.remove('open');
  }
});

// ---------- SCROLL ANIMATIONS ----------
// Add fade-in class to elements we want to animate
const animatedElements = document.querySelectorAll(
  '.skill-card, .edu-card, .contact-card, .about-grid, .section-title, .section-label'
);

animatedElements.forEach((el) => {
  el.classList.add('fade-in');
});

// IntersectionObserver — triggers animation when element enters view
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // animate once only
      }
    });
  },
  { threshold: 0.12 }
);

animatedElements.forEach((el) => observer.observe(el));

// ---------- NAVBAR SHRINK ON SCROLL ----------
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.padding = '0.8rem 2rem';
  } else {
    nav.style.padding = '1.2rem 2rem';
  }
});

// ---------- ACTIVE NAV LINK HIGHLIGHT ----------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#f0eeff';
    }
  });
});

// ---------- SMOOTH SCROLL FOR ALL ANCHOR LINKS ----------
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---------- SKILL CARD TILT EFFECT ----------
document.querySelectorAll('.skill-card').forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-3px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ---------- TYPING EFFECT ON HERO BADGE ----------
const badge = document.querySelector('.hero-badge');
if (badge) {
  const originalText = badge.textContent.trim();
  badge.textContent = '✦ ';

  const messages = [
    'Open to Opportunities',
    'BCA Student',
    'Tech Intern',
    'Coding Enthusiast',
  ];

  let msgIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const current = messages[msgIndex];

    if (!isDeleting) {
      charIndex++;
      badge.textContent = '✦ ' + current.slice(0, charIndex);
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1800);
        return;
      }
    } else {
      charIndex--;
      badge.textContent = '✦ ' + current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        msgIndex = (msgIndex + 1) % messages.length;
      }
    }
    setTimeout(typeEffect, isDeleting ? 50 : 80);
  }

  setTimeout(typeEffect, 1000);
}

// ---------- CONSOLE EASTER EGG ----------
console.log(
  '%c👋 Hi there! I\'m Mudassira Maryam.',
  'color: #7c6cfc; font-size: 16px; font-weight: bold;'
);
console.log(
  '%c🚀 This portfolio was built with HTML, CSS & JavaScript.',
  'color: #c084fc; font-size: 13px;'
);
