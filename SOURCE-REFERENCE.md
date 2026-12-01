# Source document and correction notes

## Source of truth

This project is based on the user's original document: **`FLICKFUSION FINALDOC.docx`** (project report titled **“FLICK FUSION USING RASABOT”**, 2021–2024). The report describes a conversational movie-title recommendation system that uses genre, mood, and theme preferences.

## Report material used

- Abstract and introduction: purpose of simplifying movie discovery and returning movie titles based on preferences.
- Aim, objectives, motivation, and scope: quick, personalized recommendations using natural-language interaction.
- Technologies: Python, Rasa, HTML/CSS, Bootstrap, and Git.
- Requirements and system design: browser-based frontend with a separately hosted Python/Rasa backend.
- Source-code section: original `index.html`, `services.html`, JavaScript, Rasa domain/NLU/rules/stories, and Python custom action.

## Corrections made for this upload

1. Recreated a responsive `style.css` because the report references `style.css` but does not provide its stylesheet source as a complete file.
2. Organized the Rasa source under `backend/` (`domain.yml`, `data/`, `actions/`, `endpoints.yml`, and `requirements.txt`).
3. Corrected Python indentation and made the custom action read its API key from the server environment variable `RAPIDAPI_KEY`.
4. Removed the hard-coded API credential that appeared in the report. Do not add a real API key to GitHub.
5. Added a browser-side demo recommendation mode so the public GitHub Pages site can respond without a running Rasa server. A live Rasa connection requires separately hosting the backend and configuring its REST webhook URL in `chat.js`.

## Important deployment limitation

GitHub Pages hosts static website files; it does not run Python, Rasa, or custom server actions. The frontend pages can be published on GitHub Pages, while the `backend/` folder is source code for separate backend hosting.
