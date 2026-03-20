/* ===================================================
   JOMEL COLINA ABOBO - PORTFOLIO SCRIPTS
   =================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---- Hero Particle Effect (tsParticles) ----
  if (typeof tsParticles !== 'undefined') {
    tsParticles.load('heroParticles', {
      fullScreen: { enable: false },
      particles: {
        number: { value: 80, density: { enable: true, area: 900 } },
        color: { value: ['#2563eb', '#60a5fa', '#f59e0b', '#fbbf24'] },
        opacity: { value: { min: 0.15, max: 0.5 }, animation: { enable: true, speed: 1, minimumValue: 0.1 } },
        size: { value: { min: 1, max: 3 } },
        move: { enable: true, speed: 0.6, direction: 'none', outModes: 'out' },
        links: { enable: true, color: '#2563eb', distance: 130, opacity: 0.12, width: 0.8 },
      },
      interactivity: {
        events: {
          onHover: { enable: true, mode: 'grab' },
          resize: true,
        },
        modes: {
          grab: { distance: 160, links: { opacity: 0.3 } },
        },
      },
      detectRetina: true,
    });
  }

  // ---- Typing Effect ----
  const typingEl = document.getElementById('typingText');
  const phrases = [
    'Senior Full-Stack Developer',
    'Laravel & Vue.js Specialist',
    'Shopify & E-commerce Expert',
    'AI-Integrated Web Solutions',
    'Remote-Ready | EU & US Markets'
  ];
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeEffect() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      typingEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      delay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(typeEffect, delay);
  }

  typeEffect();

  // ---- Mobile Navigation ----
  const mobileToggle = document.getElementById('mobileNavToggle');
  const sidebar = document.getElementById('sidebar');

  mobileToggle.addEventListener('click', () => {
    mobileToggle.classList.toggle('active');
    sidebar.classList.toggle('open');
  });

  // Close sidebar when clicking a nav link (mobile)
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 768) {
        mobileToggle.classList.remove('active');
        sidebar.classList.remove('open');
      }
    });
  });

  // ---- Active Navigation on Scroll ----
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNav() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav);
  highlightNav();

  // ---- Skill Group Animation ----
  const skillGroups = document.querySelectorAll('.skill-group');
  let skillsAnimated = false;

  function animateSkills() {
    const skillsSection = document.getElementById('skills');
    if (!skillsSection) return;

    const rect = skillsSection.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.75 && rect.bottom > 0;

    if (inView && !skillsAnimated) {
      skillsAnimated = true;

      skillGroups.forEach((group, index) => {
        setTimeout(() => {
          group.classList.add('visible');
        }, index * 100);
      });
    }
  }

  window.addEventListener('scroll', animateSkills);
  animateSkills();

  // ---- Fade-in on Scroll ----
  // Add fade-in class to elements
  const fadeTargets = document.querySelectorAll(
    '.stat-card, .timeline-card, .project-card, .cert-card, .contact-card'
  );

  fadeTargets.forEach(el => el.classList.add('fade-in'));

  function handleFadeIn() {
    fadeTargets.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.88) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', handleFadeIn);
  handleFadeIn();

  // ---- Portfolio Show More Toggle ----
  const portfolioToggle = document.getElementById('portfolioToggle');
  const portfolioMore = document.getElementById('portfolioMore');

  // ---- Portfolio Filter Tabs ----
  const filterBtns = document.querySelectorAll('.filter-btn');
  const allProjectCards = document.querySelectorAll('.project-card');
  const filterGrid = document.getElementById('filterGrid');
  const mainGrid = document.querySelector('.portfolio > .container > .portfolio-grid:not(#filterGrid)');
  const moreGrid = portfolioMore ? portfolioMore.querySelector('.portfolio-grid') : null;

  // Insert a placeholder before each card so we can restore them later
  const cardPlaceholders = [];
  allProjectCards.forEach(card => {
    const placeholder = document.createComment('card-placeholder');
    card.parentElement.insertBefore(placeholder, card);
    cardPlaceholders.push({ card, placeholder });
  });

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      if (filter === 'all') {
        // Move cards back to their placeholder positions
        filterGrid.classList.remove('active');
        cardPlaceholders.forEach(({ card, placeholder }) => {
          placeholder.parentNode.insertBefore(card, placeholder.nextSibling);
        });
        mainGrid.style.display = '';
        if (portfolioMore) {
          portfolioMore.style.display = '';
          portfolioMore.classList.remove('filter-open');
        }
        if (portfolioToggle) {
          portfolioToggle.style.display = '';
        }
      } else {
        // Move matching cards into single filter grid
        filterGrid.innerHTML = '';
        mainGrid.style.display = 'none';
        if (portfolioMore) {
          portfolioMore.style.display = 'none';
        }
        if (portfolioToggle) {
          portfolioToggle.style.display = 'none';
        }

        allProjectCards.forEach(card => {
          const stacks = (card.dataset.stack || '').split(' ');
          if (stacks.includes(filter)) {
            filterGrid.appendChild(card);
          }
        });
        filterGrid.classList.add('active');
      }

      // Re-trigger fade-in for newly visible cards
      setTimeout(handleFadeIn, 50);
    });
  });

  if (portfolioToggle && portfolioMore) {
    portfolioToggle.addEventListener('click', () => {
      const isOpen = portfolioMore.classList.toggle('open');
      portfolioToggle.classList.toggle('open');
      portfolioToggle.querySelector('span').textContent = isOpen ? 'Show Less' : 'Show More Projects';

      if (isOpen) {
        portfolioMore.querySelectorAll('.project-card').forEach(el => {
          el.classList.add('fade-in');
        });
        setTimeout(handleFadeIn, 50);
      }
    });
  }

  // ---- Contact Form (basic handler) ----
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const btn = contactForm.querySelector('.btn-submit span');
      const originalText = btn.textContent;
      btn.textContent = 'Sending...';

      // Simulate form submission
      setTimeout(() => {
        btn.textContent = 'Message Sent!';
        contactForm.reset();
        setTimeout(() => {
          btn.textContent = originalText;
        }, 3000);
      }, 1500);
    });
  }

  // ---- Smooth scroll for anchor links ----
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

});
