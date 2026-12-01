
/* =====================================
   FLICK FUSION - MOVIE CHATBOT
===================================== */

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

  /* OPEN AND CLOSE CHAT */

  function openChat() {
    chatMain.hidden = false;
    launcher.hidden = true;
    input.focus();
  }

  function closeChat() {
    chatMain.hidden = true;
    launcher.hidden = false;
  }

  launcher.addEventListener('click', openChat);

  if (closeButton) {
    closeButton.addEventListener('click', closeChat);
  }

  /* DISPLAY MESSAGES */

  function addMessage(text, type) {
    const bubble = document.createElement('div');
    bubble.className = `message ${type}-message`;

    const paragraph = document.createElement('p');
    paragraph.textContent = text;

    bubble.appendChild(paragraph);
    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  /* MOVIE RECOMMENDATIONS */

  function recommendations(message) {
    const q = message.toLowerCase().trim();

    if (q.includes('sci') || q.includes('space')) {
      return 'Great choice! Try Interstellar, Arrival, The Martian, Dune, or Edge of Tomorrow. What mood are you looking for: dark, lighthearted, mysterious, or thrilling?';
    }

    if (q.includes('romance') || q.includes('romantic') || q.includes('comedy')) {
      return 'For romance and laughs, try About Time, The Proposal, Crazy Rich Asians, 10 Things I Hate About You, or Notting Hill. Would you like another genre?';
    }

    if (q.includes('thriller') || q.includes('mystery')) {
      return 'For a gripping thriller, try Prisoners, Gone Girl, Shutter Island, Knives Out, or Zodiac. Do you prefer a dark or mysterious mood?';
    }

    if (q.includes('horror') || q.includes('scary')) {
      return 'For a spooky night, try The Conjuring, A Quiet Place, Get Out, The Others, or Hereditary. Want something more chilling?';
    }

    if (q.includes('action') || q.includes('adventure')) {
      return 'For action and adventure, try Mad Max: Fury Road, John Wick, Top Gun: Maverick, Mission: Impossible – Fallout, or The Dark Knight.';
    }

    if (q.includes('dark') || q.includes('chilling') ||
        q.includes('mysterious') || q.includes('lighthearted')) {
      return `A ${q} mood — got it! Tell me a genre (Sci-Fi, Romantic Comedy, Thriller, Horror, or Action) and I'll narrow down the movie picks.`;
    }

    if (q === 'hi' || q === 'hello' || q.includes('hey')) {
      return 'Hello! Welcome to Flick Fusion. Choose a genre below or tell me what kind of movie you want to watch.';
    }

    return 'Tell me a genre or mood, such as Sci-Fi, Romantic Comedy, Thriller, Horror, Action, dark, or lighthearted.';
  }

  /* QUICK REPLIES */

  function removeQuickReplies() {
    const replies = document.getElementById('quickReplies');
    if (replies) replies.remove();
  }

  /* SEND MESSAGE */

  async function sendMessage(text) {
    const userMessage = text.trim();
    if (!userMessage) return;

    addMessage(userMessage, 'user');
    removeQuickReplies();

    if (!RASA_SERVER_URL) {
      addMessage(recommendations(userMessage), 'bot');
      return;
    }

    try {
      const response = await fetch(RASA_SERVER_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender: sender,
          message: userMessage
        })
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const replies = await response.json();

      if (Array.isArray(replies) && replies.some(item => item && item.text)) {
        replies.forEach(item => {
          if (item && item.text) addMessage(item.text, 'bot');
        });
      } else {
        addMessage('I did not receive a response. Please try again.', 'bot');
      }

    } catch (error) {
      console.error('Chatbot connection error:', error);
      addMessage(
        'I could not connect to the movie assistant server. ' +
        recommendations(userMessage),
        'bot'
      );
    }
  }

  /* FORM SUBMISSION */

  form.addEventListener('submit', function(event) {
    event.preventDefault();

    const text = input.value.trim();
    if (!text) return;

    input.value = '';
    sendMessage(text);
  });

  /* QUICK REPLY CLICK HANDLING */

  messages.addEventListener('click', function(event) {
    const button = event.target.closest('.quick-reply');
    if (button && button.dataset.message) {
      sendMessage(button.dataset.message);
    }
  });

  /* RESTART CHAT */

  if (restartButton) {
    restartButton.addEventListener('click', function() {
      messages.innerHTML = `
        <div class="message bot-message">
          <p>Hey there 👋 Welcome to Flick Fusion! I can help you discover a movie. Which genre would you like to explore?</p>
        </div>
        <div class="quick-replies" id="quickReplies">
          <button class="quick-reply" type="button" data-message="Sci-Fi">Sci-Fi</button>
          <button class="quick-reply" type="button" data-message="Romantic Comedy">Romantic Comedy</button>
          <button class="quick-reply" type="button" data-message="Thriller">Thriller</button>
          <button class="quick-reply" type="button" data-message="Horror">Horror</button>
          <button class="quick-reply" type="button" data-message="Action Adventure">Action - Adventure</button>
        </div>
      `;
    });
  }
}
