document.addEventListener('DOMContentLoaded', () => {

  // ── LOADER ──
  const loader = document.getElementById('loader');
  const hideLoader = () => loader.classList.add('hidden');

  window.addEventListener('load', () => setTimeout(hideLoader, 600));
  setTimeout(hideLoader, 3000); // fallback

  // ── CUSTOM CURSOR ──
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');

  if (dot && ring && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    });

    (function animateRing() {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    })();

    document.querySelectorAll('a, button, .project-card, .team-card, .filter-btn, input, select, textarea')
      .forEach(el => {
        el.addEventListener('mouseenter', () => ring.classList.add('hover'));
        el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
      });
  }

  // ── NAVBAR SCROLL ──
  const navbar = document.getElementById('navbar');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // Active link
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('active'));
        document.querySelector(`.nav-links a[href="#${entry.target.id}"]`)?.classList.add('active');
      }
    });
  }, { threshold: 0.4 }).observe && sections.forEach(s => {
    new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(a => a.classList.remove('active'));
          document.querySelector(`.nav-links a[href="#${entry.target.id}"]`)?.classList.add('active');
        }
      });
    }, { threshold: 0.4 }).observe(s);
  });

  // ── HAMBURGER ──
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  function closeMenu() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    hamburger.setAttribute('aria-label', 'Abrir menu');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));

  document.addEventListener('click', (e) => {
    if (navLinks.classList.contains('open') && !navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      closeMenu();
    }
  });

  // ── HERO PARTICLES ──
  const particlesContainer = document.getElementById('heroParticles');
  const particleColors = ['#D4881A', '#E8A030', '#C0392B', '#A3600E', '#E8C080'];

  function createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';

    const duration = Math.random() * 7 + 4;
    const delay = Math.random() * 4;

    particle.style.cssText = `
      left: ${Math.random() * 100}%;
      bottom: -10px;
      width: ${Math.random() * 3 + 1}px;
      height: ${Math.random() * 3 + 1}px;
      background: ${particleColors[Math.floor(Math.random() * particleColors.length)]};
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;

    particlesContainer.appendChild(particle);
    setTimeout(() => particle.remove(), (duration + delay) * 1000);
  }

  for (let i = 0; i < 18; i++) createParticle();
  setInterval(() => {
    if (document.querySelectorAll('.particle').length < 22) createParticle();
  }, 700);

  // ── SCROLL REVEAL ──
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.project-card').forEach((el, i) => {
    el.classList.add('reveal', `reveal-delay-${(i % 6) + 1}`);
    revealObserver.observe(el);
  });

  document.querySelectorAll('.team-card').forEach((el, i) => {
    el.classList.add('reveal', `reveal-delay-${i + 1}`);
    revealObserver.observe(el);
  });

  document.querySelectorAll('.about-grid').forEach(el => {
    el.classList.add('reveal');
    revealObserver.observe(el);
  });

  // ── SKILL BARS ──
  const skillFills = document.querySelectorAll('.skill-fill[data-fill]');
  const skillSection = document.querySelector('.about-skills');

  if (skillSection) {
    new IntersectionObserver((entries, observer) => {
      if (entries[0].isIntersecting) {
        skillFills.forEach(fill => {
          fill.style.setProperty('--fill-target', `${fill.dataset.fill}%`);
          requestAnimationFrame(() => fill.classList.add('animated'));
        });
        observer.disconnect();
      }
    }, { threshold: 0.3 }).observe(skillSection);
  }

  // ── PROJECT FILTERS ──
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-card', !match);

        if (match) {
          card.style.animation = 'none';
          requestAnimationFrame(() => card.style.animation = '');
        }
      });
    });
  });

  // Keyboard accessibility
  cards.forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.querySelector('.card-link-btn')?.click();
      }
    });
  });

  // ── TILT NOS CARDS DE EQUIPE ──
  document.querySelectorAll('[data-tilt]').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      card.style.transform = `perspective(800px) rotateX(${dy * -6}deg) rotateY(${dx * 6}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => card.style.transform = '');
  });

  // ── SMOOTH SCROLL ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      window.scrollTo({
        top: target.getBoundingClientRect().top + window.scrollY - 80,
        behavior: 'smooth'
      });
    });
  });

  // ── BACK TO TOP ──
  const backToTop = document.querySelector('.back-to-top');
  if (backToTop) {
    window.addEventListener('scroll', () => {
      backToTop.style.opacity = window.scrollY > 400 ? '1' : '0.3';
    }, { passive: true });
  }

});
