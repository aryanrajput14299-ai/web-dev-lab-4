# Lab Assignment 4: Prompt Quizzer – JavaScript Console Quiz Game

## Description
**Prompt Quizzer** is a JavaScript quiz game designed to run in the browser console using `prompt()` and `alert()`, storing questions and answers in an array of objects (`quizQuestions`), iterating through them via `runQuiz()` with a `for` loop, normalizing inputs with `.toLowerCase().trim()`, and tracking the final score.

For convenient local browser testing, it can also be launched through a lightweight local page/server (`index.html` + `quiz.js`) with a **Start Quiz** button.

## Features
- **Array-Driven Questions:** Stores questions and expected answers cleanly in `quizQuestions`.
- **Case & Space Normalization:** Uses `.toLowerCase().trim()` so capitalization and extra spaces do not cause false mismatches.
- **Instant Feedback & Score Tracking:** Displays immediate `alert()` feedback after each answer and shows the final score out of total questions at the end.
- **Local Browser Trigger Support:** Supports starting/restarting from a local page (`Start Quiz` button or page refresh) as well as running directly in the browser console.

## How to Run

### Option 1: Directly in Browser Console (Standard Lab Method)
1. Open any webpage or blank tab in Chrome, Edge, or Firefox.
2. Open **Developer Tools** (`F12`, or `Ctrl + Shift + I` on Windows/Linux / `Cmd + Option + I` on macOS) and go to the **Console** tab.
3. Paste the contents of `quiz.js` (if Chrome/Edge prompts you on first paste, type `allow pasting` and press `Enter`, then paste `quiz.js`).
4. Press `Enter` to start the quiz, answer each `prompt()`, and view feedback and your final score in `alert()` dialogs.

### Option 2: Locally via Browser / Live Server
1. Keep `index.html` and `quiz.js` in the same folder.
2. Serve the folder locally (for example, using **VS Code Live Server** or `npx serve` / `python -m http.server`) and ensure popups are allowed for that local address.
3. Open the page in your browser and click **Start Quiz** (or refresh `F5`) to launch the prompts.

## Repository Files
- `quiz.js` – Core quiz logic and question bank.
- `README.md` – Setup, testing, and submission documentation.
- *(Optional local test file)* `index.html` – Simple local wrapper to trigger `quiz.js` in the browser.# web-dev-lab-4
