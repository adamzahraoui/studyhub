# StudyHub — Microeconomics & Biology

This is a local, editable recovery of the publicly accessible StudyHub website. It preserves the site's original HTML, CSS, JavaScript, course material, layout, and browser-based interactions. The requested personalized welcome dialog and dashboard greeting have been removed.

## Run locally

No package installation or build step is required.

1. Install Python 3 if it is not already available.
2. From this project directory, start a local web server:

   ```sh
   python3 -m http.server 8000
   ```

3. Open <http://localhost:8000> in a browser.
4. Stop the server with `Ctrl+C`.

Opening `index.html` directly may prevent some browser features from working; use the local server instead.

## Publish with GitHub Pages

GitHub Pages is enabled for this repository. The GitHub Actions workflow in `.github/workflows/deploy.yml` deploys the site whenever changes are pushed to `main`. After a successful run, use the public URL shown in the workflow run's deployment environment.

## Project files

- `index.html` — application shell and page metadata
- `style.css` — original responsive styling and themes
- `lessons.js` — the six Microeconomics and three Biology chapters
- `practice.js` — practice questions, worked exercises, flashcards, and exam content
- `visuals.js` — interactive course diagrams
- `app.js` — navigation, rendering and interactive study workflows
- `progress-state.js` — validated local-storage state
- `study-search.js` — accent-insensitive content index and ranked search
- `study-practice.js` — exam sampling and answer validation
- `tests/` — dependency-free Node.js regression tests

Progress, bookmarks, quiz attempts, and theme preference are stored in browser local storage. Existing valid `studyhub-v1` progress remains compatible. If browser storage is unavailable, the site still works for the current session; progress cannot persist. No student records are uploaded by the application.

## Verify changes

Use Node.js 22 or later; the regression tests need no installed packages:

```sh
node --test tests/*.test.cjs
```

For a browser smoke test, serve the site locally, then check the dashboard, lesson completion and bookmarks, QCM answer submission, flashcard reveal, mock exam scoring, progress history, search, and a keyboard-only visit using Tab and Escape. Verify that lesson deep links remain visible below the top bar and that missing routes fall back to the dashboard.

## Recovery limits

The public site's Source coverage page states that seven supplied course files underpin its lessons, but the original PowerPoint/PDF files are not included on the website. It also notes that linked videos, embedded narration, and live QR activities were outside the processed study material. Image-based recap/exercise material in the source decks is not available as original source files here. The local project therefore preserves the course content and interactive material that the website itself exposes, but cannot include those unavailable source files or external activities.

## Changes made

- Removed the opening personalized welcome popup, flower artwork, message, and display/session-storage logic.
- Removed the personalized dashboard greeting and its empty layout space.
- Kept the “By Adam Zahraoui - AKIRA” credit and all other original website content.
