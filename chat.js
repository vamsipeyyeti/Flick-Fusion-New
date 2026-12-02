
/* =====================================
   FLICK FUSION - MOVIE CHATBOT
   Frontend Only - Demo Recommendations
===================================== */

const sender = `flickfusion-${Date.now()}`;

const messages = document.getElementById('chatMessages');
const form = document.getElementById('chatForm');
const input = document.getElementById('chatInput');

const launcher = document.getElementById('chatLauncher');
const chatMain = document.getElementById('chatMain');
const closeButton = document.getElementById('closeChat');
const restartButton = document.getElementById('restartChat');

if (messages && form && input && launcher && chatMain) {

  // OPEN CHAT
  function openChat() {
    chatMain.hidden = false;
    launcher.hidden = true;
    input.focus();
  }

  // CLOSE CHAT
  function closeChat() {
    chatMain.hidden = true;
    launcher.hidden = false;
  }

  launcher.addEventListener('click', openChat);

  closeButton?.addEventListener('click', closeChat);

  // ADD MESSAGE
  function addMessage(text, type = 'bot') {
    const bubble = document.createElement('div');
    bubble.className = `message ${type}-message`;

    const paragraph = document.createElement('p');
    paragraph.textContent = text;

    bubble.appendChild(paragraph);
    messages.appendChild(bubble);

    messages.scrollTop = messages.scrollHeight;
  }

  // MOVIE DATABASE
  const movieCollections = {
    'sci-fi': [
      'Interstellar',
      'Arrival',
      'The Martian',
      'Dune',
      'Edge of Tomorrow'
    ],

    'romance': [
      'About Time',
      'The Proposal',
      'Crazy Rich Asians',
      '10 Things I Hate About You',
      'Notting Hill'
    ],

    'romantic comedy': [
      'About Time',
      'The Proposal',
      'Crazy Rich Asians',
      '10 Things I Hate About You',
      'Notting Hill'
    ],

    'thriller': [
      'Prisoners',
      'Gone Girl',
      'Shutter Island',
      'Knives Out',
      'Zodiac'
    ],

    'horror': [
      'The Conjuring',
      'A Quiet Place',
      'Get Out',
      'The Others',
      'Hereditary'
    ],

    'action': [
      'Mad Max: Fury Road',
      'John Wick',
      'Top Gun: Maverick',
      'Mission: Impossible – Fallout',
      'The Dark Knight'
    ],

    'comedy': [
      'The Hangover',
      'Free Guy',
      'The Intern',
      'Game Night',
      'Jumanji: Welcome to the Jungle'
    ],

    'animation': [
      'Inside Out',
      'Coco',
      'Spider-Man: Into the Spider-Verse',
      'Up',
      'Finding Nemo'
    ],

    'drama': [
      'The Shawshank Redemption',
      'Forrest Gump',
      'The Pursuit of Happyness',
      'The Green Mile',
      'Good Will Hunting'
    ],

    'adventure': [
      'Jurassic Park',
      'The Lord of the Rings',
      'Pirates of the Caribbean',
      'Avatar',
      'The Jungle Book'
    ]
  };

  // NATURAL CHAT RESPONSES
  function getResponse(message) {
    const text = message.toLowerCase().trim();

    if (/^(hi|hello|hey|hii)\b/.test(text)) {
      return {
        reply: 'Hey! 👋 Welcome back to Flick Fusion! What would you like to watch today? 🍿'
      };
    }

    if (
      text.includes('sci-fi') ||
      text.includes('sci fi') ||
      text.includes('science fiction') ||
      text.includes('space')
    ) {
      return {
        reply: 'Love that choice! 🚀 Here are some exciting Sci-Fi movies you might enjoy:',
        movies: movieCollections['sci-fi']
      };
    }

    if (
      text.includes('romance') ||
      text.includes('romantic') ||
      text.includes('love')
    ) {
      return {
        reply: 'A little romance and laughter! ❤️ Here are some lovely picks:',
        movies: movieCollections['romance']
      };
    }

    if (text.includes('thriller') || text.includes('mystery')) {
      return {
        reply: 'Ready for some suspense? 🔍 These movies will keep you guessing:',
        movies: movieCollections['thriller']
      };
    }

    if (text.includes('horror') || text.includes('scary')) {
      return {
        reply: 'Looking for a spooky experience? 👻 Here are my horror picks:',
        movies: movieCollections['horror']
      };
    }

    if (text.includes('action') || text.includes('adventure')) {
      return {
        reply: 'Get ready for some excitement! ⚡ Check out these action and adventure movies:',
        movies: movieCollections['action']
      };
    }

    if (text.includes('comedy') || text.includes('funny')) {
      return {
        reply: 'In the mood for laughs? 😂 Here are some fun movies:',
        movies: movieCollections['comedy']
      };
    }

    if (text.includes('animation') || text.includes('animated')) {
      return {
        reply: 'Time for some animated magic! ✨ Here are my picks:',
        movies: movieCollections['animation']
      };
    }

    if (text.includes('drama')) {
      return {
        reply: 'Looking for a meaningful story? 🎬 These dramas are worth watching:',
        movies: movieCollections['drama']
      };
    }

    if (text.includes('more')) {
      return {
        reply: 'Of course! 😊 Choose another genre and I will find more movie suggestions for you.'
      };
    }

    return {
      reply: 'I would love to help! 🍿 Try choosing Sci-Fi, Romance, Thriller, Horror, Comedy, Action, Animation or Drama.'
    };
  }

  // DISPLAY MOVIES
  function showMovies(movieList) {
    const container = document.createElement('div');
    container.className = 'movie-recommendations';

    movieList.forEach(title => {
      const item = document.createElement('div');
      item.className = 'movie-result';

      const name = document.createElement('span');
      name.className = 'movie-result-name';
      name.textContent = title;

      item.appendChild(name);
      container.appendChild(item);
    });

    messages.appendChild(container);
    messages.scrollTop = messages.scrollHeight;
  }

  // SEND MESSAGE
  function sendMessage(text) {
    const userText = text.trim();

    if (!userText) return;

    addMessage(userText, 'user');

    document.getElementById('quickReplies')?.remove();

    const response = getResponse(userText);

    addMessage(response.reply, 'bot');

    if (response.movies) {
      showMovies(response.movies);

      addMessage(
        'Would you like to explore another genre? 😊',
        'bot'
      );
    }
  }

  // FORM SUBMISSION
  form.addEventListener('submit', event => {
    event.preventDefault();

    const text = input.value.trim();

    if (!text) return;

    input.value = '';
    sendMessage(text);
  });

  // QUICK REPLIES
  messages.addEventListener('click', event => {
    const button = event.target.closest('.quick-reply');

    if (button?.dataset.message) {
      sendMessage(button.dataset.message);
    }
  });

  // RESTART CHAT
  function resetChat() {
    messages.innerHTML = `
      <div class="message bot-message">
        <p>
          Hey! 👋 Welcome to Flick Fusion.
          What are you in the mood for today?
          I'll help you find a movie you'll love! 🍿
        </p>
      </div>

      <div class="quick-replies" id="quickReplies">
        <button class="quick-reply" data-message="Sci-Fi">🚀 Sci-Fi</button>
        <button class="quick-reply" data-message="Romance">❤️ Romance</button>
        <button class="quick-reply" data-message="Thriller">🔍 Thriller</button>
        <button class="quick-reply" data-message="Horror">👻 Horror</button>
        <button class="quick-reply" data-message="Action">⚡ Action</button>
      </div>
    `;
  }

  restartButton?.addEventListener('click', resetChat);
}
