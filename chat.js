
/* =====================================
   FLICK FUSION - MOVIE CHATBOT
   Frontend Only - Movie Recommendations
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

  /* =====================================
     OPEN AND CLOSE CHAT
  ===================================== */

  function openChat() {
    chatMain.hidden = false;
    launcher.hidden = true;
    launcher.setAttribute('aria-expanded', 'true');

    setTimeout(() => input.focus(), 100);
  }

  function closeChat() {
    chatMain.hidden = true;
    launcher.hidden = false;
    launcher.setAttribute('aria-expanded', 'false');
    launcher.focus();
  }

  launcher.addEventListener('click', openChat);
  closeButton?.addEventListener('click', closeChat);

  /* =====================================
     SCROLL TO LATEST MESSAGE
  ===================================== */

  function scrollToBottom() {
    messages.scrollTop = messages.scrollHeight;
  }

  /* =====================================
     DISPLAY MESSAGES
  ===================================== */

  function addMessage(text, type = 'bot') {
    if (!text) return;

    const bubble = document.createElement('div');
    bubble.className = `message ${type}-message`;

    const paragraph = document.createElement('p');
    paragraph.textContent = text;

    bubble.appendChild(paragraph);
    messages.appendChild(bubble);

    scrollToBottom();
  }

  /* =====================================
     TYPING INDICATOR
  ===================================== */

  function showTyping() {
    removeTyping();

    const indicator = document.createElement('div');
    indicator.className = 'typing-indicator';
    indicator.id = 'typingIndicator';
    indicator.setAttribute('aria-label', 'Flick Fusion is typing');

    indicator.innerHTML = `
      <span></span>
      <span></span>
      <span></span>
    `;

    messages.appendChild(indicator);
    scrollToBottom();
  }

  function removeTyping() {
    document.getElementById('typingIndicator')?.remove();
  }

  /* =====================================
     MOVIE COLLECTIONS
  ===================================== */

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

  /* =====================================
     DISPLAY MOVIE RECOMMENDATIONS
  ===================================== */

  function addMovieRecommendations(movies) {
    if (!Array.isArray(movies) || movies.length === 0) return;

    const container = document.createElement('div');
    container.className = 'movie-recommendations';

    movies.forEach(movie => {
      const movieRow = document.createElement('div');
      movieRow.className = 'movie-result';

      const title = document.createElement('span');
      title.className = 'movie-result-name';
      title.textContent = movie;

      movieRow.appendChild(title);
      container.appendChild(movieRow);
    });

    messages.appendChild(container);
    scrollToBottom();
  }

  /* =====================================
     CONVERSATIONAL RESPONSES
  ===================================== */

  function getResponse(message) {
    const q = message.toLowerCase().trim();

    if (/^(hi|hello|hey|hii|good morning|good evening)$/.test(q)) {
      return {
        reply: "Hey! 👋 Welcome back to Flick Fusion! What are you in the mood to watch today? 🍿"
      };
    }

    if (
      q.includes('sci-fi') ||
      q.includes('sci fi') ||
      q.includes('science fiction') ||
      q.includes('space')
    ) {
      return {
        reply: "Sci-Fi! 🚀 Great choice. Here are some mind-blowing movies you might enjoy:",
        movies: movieCollections['sci-fi']
      };
    }

    if (
      q.includes('romantic comedy') ||
      q.includes('rom-com') ||
      q.includes('romance') ||
      q.includes('romantic') ||
      q.includes('love')
    ) {
      return {
        reply: "Romance and laughs! ❤️ Sounds like a lovely movie night. Here are some picks:",
        movies: movieCollections['romantic comedy']
      };
    }

    if (q.includes('thriller') || q.includes('mystery')) {
      return {
        reply: "A thriller! 🔍 Get ready for suspense, twists and surprises. Check out these movies:",
        movies: movieCollections['thriller']
      };
    }

    if (q.includes('horror') || q.includes('scary')) {
      return {
        reply: "Ready for some scares? 👻 Here are a few movies for your spooky movie night:",
        movies: movieCollections['horror']
      };
    }

    if (q.includes('action')) {
      return {
        reply: "Action and excitement! ⚡ Here are some movies packed with thrilling moments:",
        movies: movieCollections['action']
      };
    }

    if (q.includes('adventure')) {
      return {
        reply: "Adventure awaits! 🌍 Take a look at these exciting movie picks:",
        movies: movieCollections['adventure']
      };
    }

    if (q.includes('comedy') || q.includes('funny') || q.includes('laugh')) {
      return {
        reply: "In the mood for laughs? 😂 Here are some fun movies to brighten your day:",
        movies: movieCollections['comedy']
      };
    }

    if (q.includes('animation') || q.includes('animated')) {
      return {
        reply: "A little animated magic! ✨ Here are some wonderful picks:",
        movies: movieCollections['animation']
      };
    }

    if (q.includes('drama') || q.includes('emotional')) {
      return {
        reply: "Looking for a meaningful story? 🎬 These dramas are worth watching:",
        movies: movieCollections['drama']
      };
    }

    if (
      q.includes('dark') ||
      q.includes('lighthearted') ||
      q.includes('sweet') ||
      q.includes('emotional') ||
      q.includes('chilling')
    ) {
      return {
        reply: `Got it! A ${q} kind of movie night. 😊 Which genre would you like me to explore: Romance, Thriller, Sci-Fi, Horror or Comedy?`
      };
    }

    if (q.includes('more') || q.includes('another')) {
      return {
        reply: "Of course! 🍿 Tell me another genre and I'll suggest more movies for you."
      };
    }

    if (q.includes('thank')) {
      return {
        reply: "You're welcome! 😊 Enjoy your movie night. Come back whenever you need another recommendation!"
      };
    }

    return {
      reply: "Sounds interesting! 🍿 Tell me a genre or mood, such as Sci-Fi, Romantic Comedy, Thriller, Horror, Action, Adventure or Drama. I'll help you find something to watch."
    };
  }

  /* =====================================
     REMOVE QUICK REPLIES
  ===================================== */

  function removeQuickReplies() {
    document.getElementById('quickReplies')?.remove();
  }

  /* =====================================
     SEND MESSAGE
  ===================================== */

  function sendMessage(text) {
    const userMessage = text.trim();

    if (!userMessage) return;

    addMessage(userMessage, 'user');
    removeQuickReplies();

    showTyping();

    setTimeout(() => {
      removeTyping();

      const response = getResponse(userMessage);

      addMessage(response.reply, 'bot');

      if (response.movies) {
        addMovieRecommendations(response.movies);

        addMessage(
          "Would you like to explore another genre? 😊",
          'bot'
        );
      }
    }, 650);
  }

  /* =====================================
     FORM SUBMISSION
  ===================================== */

  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (!text) return;

    input.value = '';
    sendMessage(text);
  });

  /* =====================================
     QUICK REPLY CLICK HANDLING
  ===================================== */

  messages.addEventListener('click', function(event) {
    const button = event.target.closest('.quick-reply');

    if (button && button.dataset.message) {
      sendMessage(button.dataset.message);
    }
  });

  /* =====================================
     RESTART CONVERSATION
  ===================================== */

  function resetChat() {
    messages.innerHTML = `
      <div class="message bot-message">
        <p>
          Hey there! 👋 Welcome to Flick Fusion.

          <br><br>

          What are you in the mood for today?
          I'll help you find a movie you'll love! 🍿
        </p>
      </div>

      <div class="quick-replies" id="quickReplies">
        <button class="quick-reply" type="button" data-message="Sci-Fi">
          🚀 Sci-Fi
        </button>

        <button class="quick-reply" type="button" data-message="Romantic Comedy">
          ❤️ Romantic Comedy
        </button>

        <button class="quick-reply" type="button" data-message="Thriller">
          🔍 Thriller
        </button>

        <button class="quick-reply" type="button" data-message="Horror">
          👻 Horror
        </button>

        <button class="quick-reply" type="button" data-message="Action">
          ⚡ Action
        </button>
      </div>
    `;

    input.value = '';
    input.disabled = false;
    scrollToBottom();
    input.focus();
  }

  restartButton?.addEventListener('click', resetChat);

}

