// Set this to your publicly hosted Rasa REST webhook to connect the live bot.
// Example: const RASA_SERVER_URL = 'https://your-rasa-server.example.com/webhooks/rest/webhook';
const RASA_SERVER_URL = '';
const senderId = `flick-${Date.now()}`;
const log = document.getElementById('chatLog');
const form = document.getElementById('chatForm');
const input = document.getElementById('chatInput');
function addBubble(text, type) {
  const bubble = document.createElement('div');
  bubble.className = `bubble ${type}`;
  bubble.textContent = text;
  log.appendChild(bubble);
  log.scrollTop = log.scrollHeight;
}
function sampleReply(message) {
  const q = message.toLowerCase();
  if (q.includes('sci') || q.includes('space')) return 'Here are a few sci-fi picks: Interstellar, Arrival, The Martian, Dune, and Edge of Tomorrow. Want another genre?';
  if (q.includes('romance') || q.includes('romantic') || q.includes('comedy')) return 'Try these feel-good picks: About Time, The Proposal, Crazy Rich Asians, 10 Things I Hate About You, and Notting Hill.';
  if (q.includes('thriller') || q.includes('mystery')) return 'For a gripping thriller: Prisoners, Gone Girl, Shutter Island, Knives Out, and Zodiac.';
  if (q.includes('horror') || q.includes('scary')) return 'For a spooky night: The Conjuring, A Quiet Place, Get Out, The Others, and Hereditary.';
  if (q.includes('action')) return 'For action: Mad Max: Fury Road, John Wick, Top Gun: Maverick, Mission: Impossible – Fallout, and The Dark Knight.';
  if (q.includes('hello') || q.includes('hi')) return 'Hello! Tell me a genre or mood — sci-fi, romance, thriller, horror or action — and I’ll suggest some movies.';
  return 'Tell me a genre or mood (for example: sci-fi, romantic comedy, thriller, horror or action), and I’ll suggest movies for you.';
}
async function sendMessage(message) {
  if (!message.trim()) return;
  addBubble(message, 'user');
  if (RASA_SERVER_URL) {
    try {
      const response = await fetch(RASA_SERVER_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ sender: senderId, message }) });
      if (!response.ok) throw new Error(`Rasa returned ${response.status}`);
      const replies = await response.json();
      if (Array.isArray(replies) && replies.length) replies.forEach(reply => { if (reply.text) addBubble(reply.text, 'bot'); });
      else addBubble('I did not receive a text response. Please try another message.', 'bot');
      return;
    } catch (error) {
      addBubble('Could not reach the Rasa server. Check the server URL, CORS settings and whether the server is online.', 'bot');
      return;
    }
  }
  addBubble(sampleReply(message), 'bot');
}
form.addEventListener('submit', event => { event.preventDefault(); const message = input.value.trim(); if (!message) return; input.value = ''; sendMessage(message); });
document.querySelectorAll('.option').forEach(button => button.addEventListener('click', () => sendMessage(button.dataset.message)));
