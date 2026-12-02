
/* =====================================
   FLICK FUSION - MOVIE CHATBOT
===================================== */

// Add your deployed Rasa REST webhook URL here.
// Example: https://your-server.com/webhooks/rest/webhook
const RASA_SERVER_URL = '';

const sender = `flickfusion-${Date.now()}`;

const messages = document.getElementById('chatMessages');
const form = document.getElementById('chatForm');
const input = document.getElementById('chatInput');
const restartButton = document.getElementById('restartChat');

const launcher = document.getElementById('chatLauncher');
const chatMain = document.getElementById('chatMain');
const closeButton = document.getElementById('closeChat');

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

  if (closeButton) {
    closeButton.addEventListener('click', closeChat);
  }

  /* =====================================
     SCROLL TO LATEST MESSAGE
  ===================================== */

  function scrollToBottom() {
    messages.scrollTop = messages.scrollHeight;
  }

  /* =====================================
     DISPLAY SAFE TEXT MESSAGES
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
    const indicator = document.getElementById('typingIndicator');

    if (indicator) {
      indicator.remove();
    }
  }

  /* =====================================
     COMPACT MOVIE RECOMMENDATIONS

     Expected Rasa custom response:
     {
       "movies": [
         {
           "title": "Movie name",
           "poster": "https://image-url"
         }
       ]
     }
  ===================================== */

  function addMovieRecommendations(movies) {
    if (!Array.isArray(movies) || movies.length === 0) return;

    const container = document.createElement('div');
    container.className = 'movie-recommendations';

    movies.forEach(movie => {
      if (!movie || !movie.title) return;

      const movieRow = document.createElement('div');
      movieRow.className = 'movie-result';

      if (movie.poster) {
        const poster = document.createElement('img');

        poster.className = 'movie-thumbnail';
        poster.src = movie.poster;
        poster.alt = `${movie.title} poster`;
        poster.loading = 'lazy';

        poster.onerror = function() {
          poster.remove();
        };

        movieRow.appendChild(poster);
      }

      const title = document.createElement('span');
      title.className = 'movie-result-name';
      title.textContent = movie.title;

      movieRow.appendChild(title);
      container.appendChild(movieRow);
    });

    if (container.children.length > 0) {
      messages.appendChild(container);
      scrollToBottom();
    }
  }

  /* =====================================
     PROCESS RASA RESPONSES
  ===================================== */

  function displayRasaReplies(replies) {
    if (!Array.isArray(replies) || replies.length === 0) {
      addMessage(
        "I couldn't find a response just now. Could you try asking me another way?",
        'bot'
      );
      return;
    }

    let displayedSomething = false;

    replies.forEach(item => {
      if (!item) return;

      // Display normal conversational response.
      if (item.text) {
        addMessage(item.text, 'bot');
        displayedSomething = true;
      }

      // Support movie data returned through Rasa custom payload.
      const custom = item.custom || item;

      const movies =
        custom.movies ||
        custom.recommendations ||
        custom.movie_recommendations;

      if (Array.isArray(movies)) {
        addMovieRecommendations(movies);
        displayedSomething = true;
      }
    });

    if (!displayedSomething) {
      addMessage(
        "I'm here! Tell me what kind of movie you're looking for.",
        'bot'
      );
    }
  }

  /* =====================================
     QUICK REPLIES
  ===================================== */

  function removeQuickReplies() {
    const replies = document.getElementById('quickReplies');

    if (replies) {
      replies.remove();
    }
  }

  /* =====================================
     CONVERSATIONAL FALLBACK
     Used only when Rasa is not connected.
  ===================================== */

  function fallbackResponse(message) {
    const q = message.toLowerCase().trim();

    if (/^(hi|hello|hey|hii|good morning|good evening)$/.test(q)) {
      return "Hey! 👋 Welcome back to Flick Fusion. What are you in the mood to watch today?";
    }

    if (
      q.includes('sci-fi') ||
      q.includes('science fiction') ||
      q.includes('space')
    ) {
      return "Sci-Fi! 🚀 Great choice. Are you in the mood for space adventures, futuristic worlds, or mind-bending stories?";
    }

    if (
      q.includes('romance') ||
      q.includes('romantic') ||
      q.includes('comedy')
    ) {
      return "Romance and laughs! ❤️ Sounds like a fun movie night. Would you prefer a sweet love story, a hilarious rom-com, or something emotional?";
    }

    if (q.includes('thriller') || q.includes('mystery')) {
      return "A thriller! 🔍 Do you prefer a suspenseful mystery, a psychological thriller, or a crime investigation?";
    }

    if (q.includes('horror') || q.includes('scary')) {
      return "Ready for some scares? 👻 Would you prefer supernatural horror, psychological horror, or a proper jump-scare movie?";
    }

    if (q.includes('action') || q.includes('adventure')) {
      return "Action and adventure! ⚡ Are you looking for intense action, superhero adventures, or exciting missions?";
    }

    if (
      q.includes('dark') ||
      q.includes('lighthearted') ||
      q.includes('emotional') ||
      q.includes('funny')
    ) {
      return `Got it! A ${q} kind of movie night. Which genre should I explore for you?`;
    }

    return "Sounds interesting! Tell me a genre, movie mood, or the kind of story you enjoy. I'll help you find something to watch. 🍿";
  }

  /* =====================================
     SEND MESSAGE TO RASA
  ===================================== */

  let isSending = false;

  async function sendMessage(text) {
    const userMessage = text.trim();

    if (!userMessage || isSending) return;

    isSending = true;
    input.disabled = true;

    addMessage(userMessage, 'user');
    removeQuickReplies();

    if (!RASA_SERVER_URL) {
      addMessage(
        "I'm ready to help! My live movie recommendation service isn't connected yet. Once my movie server is connected, I'll be able to find updated movie picks for you. 🍿",
        'bot'
      );

      isSending = false;
      input.disabled = false;
      input.focus();
      return;
    }

    showTyping();

    try {
      const response = await fetch(RASA_SERVER_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          sender: sender,
          message: userMessage
        })
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const replies = await response.json();

      removeTyping();
      displayRasaReplies(replies);

    } catch (error) {
      console.error('Chatbot connection error:', error);

      removeTyping();

      addMessage(
        "I'm having trouble reaching my movie assistant right now. Please try again in a moment.",
        'bot'
      );
    } finally {
      isSending = false;
      input.disabled = false;
      input.focus();
    }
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

  if (restartButton) {
    restartButton.addEventListener('click', function() {
      messages.innerHTML = `
        <div class="message bot-message">
          <p>
            Hey! 👋 Welcome to Flick Fusion.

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

          <button class="quick-reply" type="button" data-message="Action Adventure">
            ⚡ Action & Adventure
          </button>

        </div>
      `;

      input.value = '';
      input.disabled = false;
      scrollToBottom();
      input.focus();
    });
  }

}
