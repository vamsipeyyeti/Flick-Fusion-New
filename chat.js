// Optional: add your deployed Rasa REST webhook URL here.
// Example: const RASA_SERVER_URL = 'https://your-rasa-host/webhooks/rest/webhook';
const RASA_SERVER_URL = '';
const sender = `flickfusion-${Date.now()}`;
const messages = document.getElementById('chatMessages');
const form = document.getElementById('chatForm');
const input = document.getElementById('chatInput');
const quickReplies = document.getElementById('quickReplies');

function addMessage(text, type) {
  const bubble = document.createElement('div');
  bubble.className = `message ${type}-message`;
  const p = document.createElement('p');
  p.textContent = text;
  bubble.appendChild(p);
  messages.appendChild(bubble);
  messages.scrollTop = messages.scrollHeight;
}
function recommendations(message) {
  const q = message.toLowerCase();
  if (q.includes('sci') || q.includes('space')) return 'Great choice! Try Interstellar, Arrival, The Martian, Dune, or Edge of Tomorrow. What mood are you looking for: dark, lighthearted, mysterious, or thrilling?';
  if (q.includes('romance') || q.includes('romantic') || q.includes('comedy')) return 'For romance and laughs, try About Time, The Proposal, Crazy Rich Asians, 10 Things I Hate About You, or Notting Hill. Would you like another genre?';
  if (q.includes('thriller') || q.includes('mystery')) return 'For a gripping thriller, try Prisoners, Gone Girl, Shutter Island, Knives Out, or Zodiac. Do you prefer a dark or mysterious mood?';
  if (q.includes('horror') || q.includes('scary')) return 'For a spooky night, try The Conjuring, A Quiet Place, Get Out, The Others, or Hereditary. Want something more chilling?';
  if (q.includes('action')) return 'For action and adventure, try Mad Max: Fury Road, John Wick, Top Gun: Maverick, Mission: Impossible – Fallout, or The Dark Knight.';
  if (q.includes('dark') || q.includes('chilling') || q.includes('mysterious') || q.includes('lighthearted')) return `A ${q} mood — got it! Tell me a genre (Sci-Fi, Romantic Comedy, Thriller, Horror, or Action) and I'll narrow down the movie picks.`;
  if (q.includes('hi') || q.includes('hello')) return 'Hello! Choose a genre below or type the kind of movie you want to watch.';
  return 'Tell me a genre or mood, such as Sci-Fi, Romantic Comedy, Thriller, Horror, Action, dark, or lighthearted.';
}
async function sendMessage(text) {
  if (!text.trim()) return;
  addMessage(text, 'user');
  if (quickReplies) quickReplies.remove();
  if (RASA_SERVER_URL) {
    try {
      const response = await fetch(RASA_SERVER_URL, {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({sender, message: text})
      });
      if (!response.ok) throw new Error(`Rasa server error: ${response.status}`);
      const replies = await response.json();
      if (Array.isArray(replies) && replies.some(item => item.text)) {
        replies.forEach(item => { if (item.text) addMessage(item.text, 'bot'); });
      } else addMessage('I did not receive a text response. Please try again.', 'bot');
    } catch (error) {
      addMessage('I could not connect to the Rasa server. The demo recommendations are shown instead: ' + recommendations(text), 'bot');
    }
  } else {
    addMessage(recommendations(text), 'bot');
  }
}
form.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  input.value = '';
  sendMessage(text);
});
document.querySelectorAll('.quick-reply').forEach(button => button.addEventListener('click', () => sendMessage(button.dataset.message)));
document.getElementById('restartChat').addEventListener('click', () => location.reload());
