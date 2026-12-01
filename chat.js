
/* =====================================
   FLICK FUSION - MOVIE CHATBOT
===================================== */

// Add your deployed Rasa REST webhook URL when available.
const RASA_SERVER_URL = '';

const sender = `flickfusion-${Date.now()}`;

const messages = document.getElementById('chatMessages');
const form = document.getElementById('chatForm');
const input = document.getElementById('chatInput');
const quickReplies = document.getElementById('quickReplies');
const restartButton = document.getElementById('restartChat');

// Check that the chatbot elements exist.
if (messages && form && input) {

  /* =====================================
     DISPLAY CHAT MESSAGES
  ===================================== */

  function addMessage(text, type) {
    const bubble = document.createElement('div');
    bubble.className = `message ${type}-message`;

    const paragraph = document.createElement('p');
    paragraph.textContent = text;

    bubble.appendChild(paragraph);
    messages.appendChild(bubble);

    messages.scrollTop = messages.scrollHeight;
  }

  /* =====================================
     MOVIE RECOMMENDATIONS
  ===================================== */

  function recommendations(message) {
    const q = message.toLowerCase().trim();

    if (q.includes('sci') || q.includes('space')) {
      return 'Great choice! Try Interstellar, Arrival, The Martian, Dune, or Edge of Tomorrow. What mood are you looking for: dark, lighthearted, mysterious, or thrilling?';
    }

    if (
      q.includes('romance') ||
      q.includes('romantic') ||
      q.includes('comedy')
    ) {
      return 'For romance and laughs, try About Time, The Proposal, Crazy Rich Asians, 10 Things I Hate About You, or Notting Hill. Would you like another genre?';
    }

    if (
      q.includes('thriller') ||
      q.includes('mystery')
    ) {
      return 'For a gripping thriller, try Prisoners, Gone Girl, Shutter Island, Knives Out, or Zodiac. Do you prefer a dark or mysterious mood?';
    }

    if (
      q.includes('horror') ||
      q.includes('scary')
    ) {
      return 'For a spooky night, try The Conjuring, A Quiet Place, Get Out, The Others, or Hereditary. Want something more chilling?';
    }

    if (
      q.includes('action') ||
      q.includes('adventure')
    ) {
      return 'For action and adventure, try Mad Max: Fury Road, John Wick, Top Gun: Maverick, Mission: Impossible – Fallout, or The Dark Knight.';
    }

    if (
      q.includes('dark') ||
      q.includes('chilling') ||
      q.includes('mysterious') ||
      q.includes('lighthearted')
    ) {
      return `A ${q} mood — got it! Tell me a genre (Sci-Fi, Romantic Comedy, Thriller, Horror, or Action) and I'll narrow down the movie picks.`;
    }

    if (
      q === 'hi' ||
      q === 'hello' ||
      q.includes('hey')
    ) {
      return 'Hello! Welcome to Flick Fusion. Choose a genre below or tell me what kind of movie you want to watch.';
    }

    return 'Tell me a genre or mood, such as Sci-Fi, Romantic Comedy, Thriller, Horror, Action, dark, or lighthearted.';
  }

  /* =====================================
     REMOVE QUICK REPLIES
  ===================================== */

  function removeQuickReplies() {
    if (quickReplies && quickReplies.isConnected) {
      quickReplies.remove();
    }
  }

  /* =====================================
     SEND MESSAGE
  ===================================== */

  async function sendMessage(text) {
    const userMessage = text.trim();

    if (!userMessage) return;

    addMessage(userMessage, 'user');
    removeQuickReplies();

    // Demo mode: no backend connection required.
    if (!RASA_SERVER_URL) {
      addMessage(recommendations(userMessage), 'bot');
      return;
    }

    // Connect to the Rasa server if configured.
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

      if (
        Array.isArray(replies) &&
        replies.some(item => item && item.text)
      ) {
        replies.forEach(item => {
          if (item && item.text) {
            addMessage(item.text, 'bot');
          }
        });
      } else {
        addMessage(
          'I did not receive a response. Please try again.',
          'bot'
        );
      }

    } catch (error) {
      console.error('Chatbot connection error:', error);

      addMessage(
        'I could not connect to the movie assistant server. Here are some demo recommendations: ' +
        recommendations(userMessage),
        'bot'
      );
    }
  }

  /* =====================================
     CHAT FORM SUBMISSION
  ===================================== */

  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (!text) return;

    input.value = '';
    sendMessage(text);
  });

  /* =====================================
     QUICK REPLY BUTTONS
  ===================================== */

  document.querySelectorAll('.quick-reply').forEach(button => {
    button.addEventListener('click', function() {
      const message = this.dataset.message;

      if (message) {
        sendMessage(message);
      }
    });
  });

  /* =====================================
     RESTART CHAT
  ===================================== */

  if (restartButton) {
    restartButton.addEventListener('click', function() {
      messages.innerHTML = `
        <div class="message bot-message">
          <p>Hey there 👋 Welcome to Flick Fusion! I can help you discover a movie. Which genre would you like to explore?</p>
        </div>
        <div class="quick-replies" id="quickReplies">
          <button class="quick-reply" data-message="Sci-Fi">Sci-Fi</button>
          <button class="quick-reply" data-message="Romantic Comedy">Romantic Comedy</button>
          <button class="quick-reply" data-message="Thriller">Thriller</button>
          <button class="quick-reply" data-message="Horror">Horror</button>
          <button class="quick-reply" data-message="Action Adventure">Action - Adventure</button>
        </div>
      `;

      // Restore quick reply functionality.
      messages.querySelectorAll('.quick-reply').forEach(button => {
        button.addEventListener('click', function() {
          const message = this.dataset.message;

          if (message) {
            sendMessage(message);
          }
        });
      });
    });
  }
}
