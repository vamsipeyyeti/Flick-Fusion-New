# Flick Fusion — original-style reconstruction

This project restores the light portfolio layout and purple/blue chatbot interface shown in the original college project report.

## Website
- `index.html` — portfolio home, About, Projects, Team and Contact sections
- `style.css` and `script.js` — responsive layout and navigation
- `services.html` — chatbot page
- `chat.css` and `chat.js` — chatbot styling and demo recommendations
- `static/img/` — visual reference crops and fallback avatar

## GitHub Pages
Upload the contents of this folder to the root of your `Flick-Fusion-New` repository. GitHub Pages can host the HTML, CSS and JavaScript frontend.

## Rasa backend
The `backend/` folder contains Rasa project configuration. GitHub Pages does not run Python/Rasa. To connect the chatbot to a live Rasa server:
1. Deploy the Rasa server separately.
2. Enable the REST channel in `backend/credentials.yml`.
3. Put the public REST webhook URL into `RASA_SERVER_URL` in `chat.js`.
4. Configure CORS on the Rasa server to allow your GitHub Pages domain.

Until a Rasa server URL is configured, the chat page uses built-in sample movie recommendations.
