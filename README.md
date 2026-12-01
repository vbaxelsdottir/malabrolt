# Málabrölt

Icelandic hangman and grammar quiz, React + Vite, with live language analysis and inflections.

## Run in VS Code

Node 20.19+, 22.12+ or Node 24:

```sh
npm ci
npm run dev
```

Open the printed local URL. The Vite development middleware runs the API backend too. No API key required.

## Structure

- `src/main.jsx`: mode selection and multiple-choice quiz.
- `src/Hangman.jsx`, `src/hangman.js`: hangman UI and rules.
- `src/questions.js`: reviewed local questions, with source links.
- `src/LearningPanel.jsx`: live data after an answer.
- `server/learning.js`: Málvinnsla API + BÍN API, joined through a lemma.
- `vite.config.js`: local API middleware.
- `server/worker.js`, `scripts/build.mjs`: production Worker and embedded React assets.
- `public/report.html`: Icelandic assignment report.
- `public/evidence/`: actual API and MCP verification results.

```sh
npm test
npm run build
```

Production entrypoint: `dist/server/index.js`. This is a Worker, not a static-only site. `vite preview` previews static assets only; use `npm run dev` for the complete local app.

## Live services

POST https://malvinnsla.arnastofnun.is/tag returns sentence tokens, lemmas and word classes.
GET https://bin.arnastofnun.is/api/ord/{lemma} returns inflections. Ambiguous entries may need a second request with their GUID. BÍN data belongs to Árnastofnun, CC BY-SA 4.0. Displayed forms are unchanged. Automatic analysis can be wrong; quiz scoring uses the reviewed bank.

Only known question IDs are accepted by the backend. A one-hour memory cache reduces repeat calls. An API outage does not stop the games. No player text or personal data is sent to these services.

## Reproduce the MCP verification (development only)

Python 3.10+:

```sh
python3 -m venv .venv
.venv/bin/pip install -r scripts/mcp-requirements.txt
.venv/bin/python scripts/verify_mcp.py
```

This launches Miðeind's MCP server over stdio, initializes it, lists tools and calls four checks. The runtime was pinned because the server's FastMCP imports are incompatible with MCP SDK 2.x. It is not installed in or required by visitors' browsers.

The Sites skill was read and applied during local development, verification and publication. Submission remains the student's responsibility.
