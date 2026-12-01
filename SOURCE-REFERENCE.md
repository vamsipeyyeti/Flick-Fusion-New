
# Flick Fusion – Source Document and Correction Notes

## Original Project Reference

This project is based on the original college project report:

**FLICKFUSION FINALDOC.docx**

Project title: **FLICK FUSION USING RASABOT**

Project period: 2021–2024

The project describes a conversational movie recommendation system that suggests movie titles based on users' preferred genres, moods and themes.

## Project Objectives

- Simplify movie discovery.
- Recommend movies based on user preferences.
- Support natural-language interaction.
- Provide a simple and user-friendly chatbot interface.
- Explore conversational AI using Rasa.

## Technologies Used

- Python
- Rasa Conversational AI
- HTML
- CSS
- JavaScript
- Bootstrap concepts
- Git and GitHub

## Project Structure

The current GitHub repository contains the following main files:

### Frontend

- `index.html` – Main portfolio webpage.
- `style.css` – Main website styling.
- `script.js` – Website navigation and interactions.
- `services.html` – Movie chatbot webpage.
- `chat.css` – Chatbot styling.
- `chat.js` – Chatbot functionality and demo recommendations.

### Rasa Configuration and Backend Source

- `domain.yml` – Intents, responses and custom action registration.
- `nlu.yml` – Natural-language training examples.
- `stories.yml` – Conversational training stories.
- `rules.yml` – Conversation rules.
- `config.yml` – Rasa pipeline and policies.
- `credentials.yml` – Channel configuration.
- `endpoints.yml` – Custom action server endpoint configuration.
- `actions.py` – Custom Python movie recommendation action.
- `requirements.txt` – Python dependencies.

### Image Assets

- `anime-avatar-reference.png`
- `projector-background-reference.png`
- `bot-avatar.svg`

## Corrections and Improvements

1. Recreated the responsive `style.css` stylesheet while preserving the original project's visual direction.
2. Improved the HTML structure and accessibility.
3. Updated JavaScript functionality and chatbot interactions.
4. Corrected Python indentation and custom action structure.
5. Configured the custom action to read `RAPIDAPI_KEY` from the server environment.
6. Removed hard-coded API credentials for security.
7. Added demo movie recommendations that work without a live Rasa backend.
8. Improved mobile responsiveness and chatbot usability.

## Deployment Limitations

GitHub Pages supports static HTML, CSS and JavaScript files.

It cannot directly execute:

- Python scripts
- Rasa servers
- Rasa custom actions

For live AI-powered recommendations, the Rasa server and custom action server must be hosted separately.

The website's `chat.js` must then be configured with the deployed Rasa REST webhook URL.

## Security

Never commit real API keys, passwords or private credentials to a public GitHub repository.

The RapidAPI key must remain in the backend hosting provider's environment variables.

## Project Status

The frontend supports demo movie recommendations independently.

Live AI recommendations require a separately deployed and configured Rasa backend and custom action server.
