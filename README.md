
# Flick Fusion – Movie Recommendation Website

Flick Fusion is a movie recommendation project featuring a responsive portfolio website and an interactive movie chatbot.

## Project Features

- Responsive portfolio website
- About, Projects, Team and Contact sections
- Interactive movie recommendation chatbot
- Genre-based movie suggestions
- Mood-based movie suggestions
- Rasa custom action integration
- Mobile-friendly design

## Website Files

| File | Description |
|---|---|
| `index.html` | Main portfolio website |
| `style.css` | Main website styling |
| `script.js` | Navigation and contact form functionality |
| `services.html` | Movie chatbot webpage |
| `chat.css` | Chatbot styling |
| `chat.js` | Chatbot functionality and demo recommendations |

## Image Assets

The following image assets are stored in the repository root:

- `anime-avatar-reference.png`
- `projector-background-reference.png`
- `bot-avatar.svg`

## Rasa Chatbot Backend

The repository also contains the Rasa chatbot configuration and custom action files:

- `domain.yml`
- `nlu.yml`
- `stories.yml`
- `rules.yml`
- `config.yml`
- `credentials.yml`
- `endpoints.yml`
- `actions.py`
- `requirements.txt`

GitHub Pages hosts static HTML, CSS and JavaScript files. It cannot directly run Python or a Rasa action server.

## Running the Website

1. Open the GitHub repository.
2. Enable GitHub Pages in repository Settings.
3. Select the `main` branch and `/ (root)` folder.
4. Open the published website URL.

## Running the Chatbot

The chatbot currently supports built-in demo recommendations through `chat.js`.

To connect it to a live Rasa backend:

1. Deploy the Rasa server separately.
2. Deploy the custom action server.
3. Configure the action endpoint in `endpoints.yml` for the deployed environment.
4. Enable the REST channel in `credentials.yml`.
5. Configure CORS to allow your GitHub Pages domain.
6. Set the deployed Rasa REST webhook URL in `RASA_SERVER_URL` inside `chat.js`.
7. Configure the `RAPIDAPI_KEY` securely as an environment variable on the action server.

## Important Security Note

Never upload API keys, passwords or private credentials to a public GitHub repository.

## Project Status

The frontend can run independently using demo movie recommendations. Live AI recommendations require a separately deployed and configured Rasa backend and action server.
