
/* =====================================
   FLICK FUSION - MAIN WEBSITE SCRIPT
===================================== */

// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', function() {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });

  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      navMenu.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }
  });
}

// =====================================
// ACTIVE NAVIGATION SECTION
// =====================================

const sections = document.querySelectorAll('main section[id]');
const links = document.querySelectorAll('.nav-link');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => {
          const isActive =
            link.getAttribute('href') === `#${entry.target.id}`;

          link.classList.toggle('active', isActive);
        });
      }
    });
  }, {
    rootMargin: '-35% 0px -55% 0px'
  });

  sections.forEach(section => observer.observe(section));
}

// =====================================
// CONTACT FORM
// =====================================

const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm) {
  contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    if (formNote) {
      formNote.textContent =
        'Thanks! Your message form is ready to be connected to an email service.';
    }

    contactForm.reset();
  });
}

// =====================================
// RESPONSIVE NAVIGATION
// =====================================

window.addEventListener('resize', function() {
  if (window.innerWidth > 900 && navMenu && menuToggle) {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  }
});

// =====================================
// FLICK FUSION - PARTICLE TRAIL CURSOR
// =====================================

(function() {

  const canvas = document.createElement('canvas');
  canvas.id = 'cursor-particles';

  // Apply all styling directly
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.pointerEvents = 'none';
  canvas.style.zIndex = '2147483647';

  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  if (!ctx) return;

  let particles = [];

  const colors = [
    '#7054e8',
    '#00c6ff',
    '#ff4fd8',
    '#a78bfa',
    '#ffffff'
  ];

  // Canvas resolution
  function resizeCanvas() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Create particles when mouse moves
  window.addEventListener('mousemove', function(event) {

    for (let i = 0; i < 5; i++) {

      particles.push({
        x: event.clientX,
        y: event.clientY,
        size: Math.random() * 5 + 2,
        speedX: (Math.random() - 0.5) * 2.5,
        speedY: (Math.random() - 0.5) * 2.5,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });

    }

    if (particles.length > 250) {
      particles.splice(0, particles.length - 250);
    }

  });

  // Animate particles
  function animateParticles() {

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach(function(particle) {

      particle.x += particle.speedX;
      particle.y += particle.speedY;

      particle.life -= 0.018;
      particle.size *= 0.985;

      ctx.globalAlpha = Math.max(particle.life, 0);
      ctx.fillStyle = particle.color;

      ctx.shadowBlur = 15;
      ctx.shadowColor = particle.color;

      ctx.beginPath();

      ctx.arc(
        particle.x,
        particle.y,
        particle.size,
        0,
        Math.PI * 2
      );

      ctx.fill();

    });

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    particles = particles.filter(function(particle) {
      return particle.life > 0;
    });

    requestAnimationFrame(animateParticles);
  }

  animateParticles();

})();
