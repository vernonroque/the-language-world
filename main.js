/* =========================================================
   THE LANGUAGE WORLD — main.js
   Handles: navbar scroll, mobile menu, scroll reveal,
            intensity card selection, smooth interactions
   ========================================================= */

(function () {
  'use strict';

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('navbar');
  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll();

  // ---- Mobile menu toggle ----
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', function () {
    navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });

  // ---- Scroll Reveal ----
  // Add reveal class to sections and cards
  const revealTargets = [
    '.philosophy-grid',
    '.about-inner',
    '.step-card',
    '.offering-card',
    '.benefit',
    '.pricing-card',
    '.intensity-card',
    '.free-inner',
    '.contact-inner',
    '.fact-card',
    '.pillar',
  ];

  revealTargets.forEach(function (selector) {
    document.querySelectorAll(selector).forEach(function (el) {
      el.classList.add('reveal');
    });
  });

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          // Staggered delay for grid children
          const siblings = entry.target.parentElement
            ? Array.from(entry.target.parentElement.children)
            : [];
          const index = siblings.indexOf(entry.target);
          const delay = Math.min(index * 60, 400);
          setTimeout(function () {
            entry.target.classList.add('visible');
          }, delay);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach(function (el) {
    revealObserver.observe(el);
  });

  // ---- Intensity Card Selection ----
  const intensityCards = document.querySelectorAll('.intensity-card');
  intensityCards.forEach(function (card) {
    card.addEventListener('click', function () {
      intensityCards.forEach(function (c) {
        c.classList.remove('active');
      });
      card.classList.add('active');

      // Subtle bounce animation
      card.style.transform = 'scale(0.96)';
      setTimeout(function () {
        card.style.transform = '';
      }, 150);
    });
  });

  // ---- Step cards: highlight on hover with glow ----
  const stepCards = document.querySelectorAll('.step-card');
  stepCards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      const stepNum = card.querySelector('.step-num');
      if (stepNum) {
        stepNum.style.color = 'rgba(201, 168, 76, 0.4)';
      }
    });
    card.addEventListener('mouseleave', function () {
      const stepNum = card.querySelector('.step-num');
      if (stepNum) {
        stepNum.style.color = '';
      }
    });
  });

  // ---- Active nav link on scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  const sectionObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navAnchors.forEach(function (a) {
            a.style.color = '';
          });
          const active = document.querySelector('.nav-links a[href="#' + id + '"]');
          if (active) {
            active.style.color = 'var(--gold)';
          }
        }
      });
    },
    { threshold: 0.4 }
  );

  sections.forEach(function (sec) {
    sectionObserver.observe(sec);
  });

  // ---- Smooth anchor scroll (supplementary for older browsers) ----
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ---- Hero logo: subtle parallax on mouse move ----
  const heroLogo = document.querySelector('.hero-logo-wrap');
  const heroSection = document.querySelector('.hero');
  if (heroLogo && heroSection) {
    heroSection.addEventListener('mousemove', function (e) {
      const rect = heroSection.getBoundingClientRect();
      const cx = rect.width / 2;
      const cy = rect.height / 2;
      const dx = (e.clientX - rect.left - cx) / cx;
      const dy = (e.clientY - rect.top - cy) / cy;
      heroLogo.style.transform = 'translate(' + dx * 8 + 'px, ' + dy * 6 + 'px)';
    });
    heroSection.addEventListener('mouseleave', function () {
      heroLogo.style.transform = '';
    });
  }

  // ---- Offering cards: tilt effect on mouse move ----
  document.querySelectorAll('.offering-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const midX = rect.width / 2;
      const midY = rect.height / 2;
      const tiltX = ((y - midY) / midY) * 6;
      const tiltY = ((x - midX) / midX) * -6;
      card.style.transform =
        'translateY(-6px) rotateX(' + tiltX + 'deg) rotateY(' + tiltY + 'deg)';
      card.style.transformStyle = 'preserve-3d';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  // ---- Fact cards counter animation ----
  function animateCounter(el, target, suffix) {
    const duration = 1200;
    const startTime = performance.now();
    const isSpecial = isNaN(parseInt(target));

    if (isSpecial) return; // skip non-numeric like "C2" and "∞"

    const numTarget = parseInt(target);

    function update(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * numTarget);
      el.textContent = current + (suffix || '');
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const factObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const numEl = entry.target.querySelector('.fact-num');
          if (numEl) {
            const text = numEl.textContent;
            const suffix = text.includes('+') ? '+' : '';
            animateCounter(numEl, text, suffix);
          }
          factObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  document.querySelectorAll('.fact-card').forEach(function (card) {
    factObserver.observe(card);
  });

  console.log('%c🌍 The Language World', 'font-size:18px; font-weight:bold; color:#c9a84c;');
  console.log('%cLearn to see the world differently.', 'font-size:13px; color:#888;');
})();
