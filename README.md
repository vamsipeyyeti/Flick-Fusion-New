# Flick Fusion — fresh project files

This project is reconstructed from your original project report, `FLICKFUSION FINALDOC.docx` (60-page report: project overview, objectives, technology stack, requirements, system design, implementation, and source-code sections). See `SOURCE-REFERENCE.md` for the mapping and corrections.

## Website files (upload these to the repository root)

- `index.html` — Flick Fusion project homepage, including Home, About, Projects, Team and Contact sections.
- `style.css` — responsive styling. The original report's HTML linked to `style.css`, but the report did not include the stylesheet source; this stylesheet has been recreated so the site is styled correctly.
- `script.js` — mobile navigation, active section highlighting and footer year.
- `services.html` — movie recommendation chatbot page.
- `chat.js` — browser chatbot demo with sample movie suggestions; can call a separately hosted Rasa REST webhook when configured.
- `.nojekyll` — tells GitHub Pages not to run Jekyll processing on the static files.

## Backend source (not executed by GitHub Pages)

The `backend/` folder contains the Rasa/Python files transcribed from the original report. GitHub Pages only serves static HTML, CSS, JavaScript and assets; it does not run Python/Rasa services. The chatbot page therefore works in demo mode until a Rasa server is separately hosted and its REST webhook URL is configured in `chat.js`.

The RapidAPI key shown in the report has deliberately NOT been copied into the new files. The backend reads `RAPIDAPI_KEY` from a server-side environment variable. Never publish API keys in a public GitHub repository.

## Publish on GitHub Pages

1. Open the `Flick-Fusion` repository.
2. Remove the old root-level project files, then upload the contents of this folder (not the enclosing folder itself) into the repository root.
3. Commit the upload to the branch currently selected in **Settings → Pages** (normally `main`, folder `/ (root)`).
4. Keep `index.html`, `style.css`, `script.js`, `services.html`, and `chat.js` together in the repository root.
5. Wait for the Pages deployment to finish, then hard-refresh the published site.

The backend folder may stay in the repository as source/documentation, but it will not run on GitHub Pages.
