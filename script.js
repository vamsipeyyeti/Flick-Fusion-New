
/* =====================================
   FLICK FUSION - MAIN WEBSITE SCRIPT
===================================== */

// Mobile Navigation
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');

if (menuToggle && navMenu) {

  menuToggle.addEventListener('click', function() {
    const isOpen = navMenu.classList.toggle('open');

    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  // Close menu after selecting a navigation link.
  navMenu.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', function() {
      navMenu.classList.remove('open');

      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });

  });

  // Close menu when Escape is pressed.
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      navMenu.classList.remove('open');

      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    }
  });

}

// Active Navigation Section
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

// Contact Form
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

// Smoothly close mobile navigation when page width changes.
window.addEventListener('resize', function() {

  if (window.innerWidth > 900 && navMenu && menuToggle) {

    navMenu.classList.remove('open');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';

  }

});
