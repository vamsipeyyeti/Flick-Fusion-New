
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


/* =====================================
   FLICK FUSION - PARTICLE TRAIL CURSOR
===================================== */

(() => {
  // Disable on touch devices
  if (window.matchMedia("(pointer: coarse)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.id = "cursor-particles";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let particles = [];

  const colors = [
    "#7054e8",
    "#00c6ff",
    "#ff4fd8",
    "#a78bfa"
  ];

  function resizeCanvas() {
    const ratio = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  window.addEventListener("mousemove", (event) => {
    for (let i = 0; i < 3; i++) {
      particles.push({
        x: event.clientX,
        y: event.clientY,
        size: Math.random() * 4 + 2,
        speedX: (Math.random() - 0.5) * 2,
        speedY: (Math.random() - 0.5) * 2,
        life: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }

    if (particles.length > 180) {
      particles.splice(0, particles.length - 180);
    }
  });

  function animateParticles() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle) => {
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      particle.life -= 0.018;
      particle.size *= 0.985;

      ctx.globalAlpha = Math.max(particle.life, 0);
      ctx.fillStyle = particle.color;
      ctx.shadowBlur = 12;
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

    particles = particles.filter(particle => particle.life > 0);

    requestAnimationFrame(animateParticles);
  }

  animateParticles();
})();
