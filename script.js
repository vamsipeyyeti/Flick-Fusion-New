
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
// FLICK FUSION - CUBERTO MOUSE FOLLOWER
// =====================================

(function() {

  function initializeCursor() {

    // Check library availability

    if (!window.MouseFollower || !window.gsap) {

      console.warn('Mouse Follower or GSAP library could not be loaded.');

      return;

    }

    // Disable custom cursor on touch devices

    if (
      window.matchMedia('(hover: none), (pointer: coarse)').matches
    ) {

      return;

    }

    // Register GSAP animation engine

    MouseFollower.registerGSAP(gsap);

    // Initialize custom cursor

    const cursor = new MouseFollower({

      container: document.body,

      speed: 0.55,

      ease: 'expo.out',

      skewing: 1.5,

      skewingDelta: 0.001,

      skewingDeltaMax: 0.08,

      stickDelta: 0.15,

      hideOnLeave: true,

      stateDetection: {

        '-pointer': `
          a,
          button,
          .social-icon,
          .genre-button,
          .project-card,
          .team-card,
          .movie-card
        `,

        '-hidden': `
          input,
          textarea,
          select,
          iframe
        `

      }

    });

  }


  // Initialize after DOM is ready

  if (document.readyState === 'loading') {

    document.addEventListener(
      'DOMContentLoaded',
      initializeCursor
    );

  } else {

    initializeCursor();

  }

})();
