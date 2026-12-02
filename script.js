
/* =====================================
   FLICK FUSION - MAIN WEBSITE SCRIPT
===================================== */

// =====================================
// TMDB API CONFIGURATION
// =====================================

// Get your API key from:
// https://www.themoviedb.org/settings/api

const TMDB_API_KEY = 'PASTE_YOUR_TMDB_API_KEY_HERE';

const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_URL = 'https://image.tmdb.org/t/p/w500';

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
// EXPLORE MOVIES BY GENRE
// =====================================

const genreButtons = document.querySelectorAll('.genre-button');
const selectedGenre = document.getElementById('selectedGenre');
const movieGrid = document.getElementById('movieGrid');
const movieStatus = document.getElementById('movieStatus');

const genreNames = {
  28: 'Action',
  35: 'Comedy',
  10749: 'Romance',
  27: 'Horror',
  878: 'Sci-Fi',
  53: 'Thriller',
  16: 'Animation',
  18: 'Drama',
  12: 'Adventure'
};

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

async function loadMovies(genreId) {

  if (!movieGrid || !movieStatus || !selectedGenre) {
    return;
  }

  const genreName = genreNames[genreId];

  selectedGenre.textContent = genreName || 'Movies';

  // Highlight selected genre button.
  genreButtons.forEach(button => {
    const isSelected = button.dataset.genre === String(genreId);

    button.classList.toggle('active', isSelected);
    button.setAttribute('aria-pressed', String(isSelected));
  });

  movieGrid.innerHTML = '';

  if (
    !TMDB_API_KEY ||
    TMDB_API_KEY === 'PASTE_YOUR_TMDB_API_KEY_HERE'
  ) {
    movieStatus.textContent =
      'Please add your TMDB API key in script.js to load movies.';

    return;
  }

  movieStatus.textContent = `Discovering ${genreName} movies...`;

  try {

    const url = new URL(`${TMDB_BASE_URL}/discover/movie`);

    url.searchParams.set('api_key', TMDB_API_KEY);
    url.searchParams.set('with_genres', genreId);
    url.searchParams.set('sort_by', 'popularity.desc');
    url.searchParams.set('include_adult', 'false');
    url.searchParams.set('language', 'en-US');
    url.searchParams.set('page', '1');
    url.searchParams.set('vote_count.gte', '10');

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.status}`);
    }

    const data = await response.json();

    const movies = data.results || [];

    if (movies.length === 0) {
      movieStatus.textContent = 'No movies found. Try another genre.';
      return;
    }

    movieStatus.textContent =
      `Popular ${genreName} movies for you`;

    movieGrid.innerHTML = movies.slice(0, 12).map(movie => {

      const poster = movie.poster_path
        ? `${TMDB_IMAGE_URL}${movie.poster_path}`
        : '';

      const releaseDate = movie.release_date
        ? new Date(movie.release_date + 'T00:00:00').toLocaleDateString(
            'en-IN',
            { year: 'numeric', month: 'short', day: 'numeric' }
          )
        : 'Release date unavailable';

      const rating = Number(movie.vote_average || 0).toFixed(1);

      return `
        <article class="movie-card">

          ${
            poster
              ? `<img
                  src="${poster}"
                  alt="${escapeHTML(movie.title)} poster"
                  loading="lazy"
                  onerror="this.style.display='none'">`
              : `<div class="movie-no-poster">🎬 Poster unavailable</div>`
          }

          <div class="movie-card-content">

            <h3>${escapeHTML(movie.title)}</h3>

            <p>${escapeHTML(releaseDate)}</p>

            <p class="movie-rating">
              ⭐ ${rating}/10
            </p>

            <p>
              ${escapeHTML(
                movie.overview
                  ? movie.overview.slice(0, 115) +
                    (movie.overview.length > 115 ? '...' : '')
                  : 'Movie description unavailable.'
              )}
            </p>

            <a
              href="https://www.themoviedb.org/movie/${Number(movie.id)}"
              target="_blank"
              rel="noopener noreferrer">
              View Movie
            </a>

          </div>

        </article>
      `;

    }).join('');

  } catch (error) {

    console.error('Movie loading error:', error);

    movieStatus.textContent =
      'Unable to load movies. Please check your API key and internet connection.';

  }

}

// Genre button click events.
genreButtons.forEach(button => {

  button.addEventListener('click', function() {

    const genreId = this.dataset.genre;

    loadMovies(genreId);

  });

});

// Load Action movies when the homepage opens.
if (genreButtons.length > 0) {
  loadMovies('28');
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
