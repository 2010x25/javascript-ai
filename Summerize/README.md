# Browser-Based Text Summarization (JavaScript + Transformers.js)

This project demonstrates **client-side AI text summarization directly in the browser** using JavaScript and a lightweight transformer model.  
No backend, server, or API keys are required — everything runs locally in the user’s browser.

The app takes a long piece of text as input and generates a concise summary using the **Xenova `t5-small` model** via **Transformers.js**.

---

## Features

- Runs fully in the browser (no server-side code)
- Lightweight AI model (`t5-small`)
- Uses `@xenova/transformers`
- Simple HTML + JavaScript setup
- Loading spinner & disabled button while generating summary

---

## How It Works

- The app loads a **summarization pipeline** using Transformers.js from a CDN
- The `t5-small` model is downloaded and cached by the browser
- When the user clicks **Generate Summary**:
  - The input text is processed by the model
  - A summarized version is displayed on the page

---

## Tech Stack

- **JavaScript (ES Modules)**
- **Transformers.js** (`@xenova/transformers`)
- **Pre-trained model:** `Xenova/t5-small`
- **HTML + CSS**

---

## Project Structure

```text
.
├── index.html
├── main.js
├── styles.css
└── README.md
