# Browser-Based Sentiment Analysis (JavaScript + Transformers)

This project demonstrates **real-time sentiment analysis directly in the browser** using JavaScript and a lightweight transformer model.  
The entire sentiment analysis runs **client-side**, with no backend server or API keys required.

Users can enter text and instantly see whether the sentiment is **POSITIVE or NEGATIVE**, along with a confidence score.

---

## Features

- Fully client-side AI (runs in the browser)
- No backend or API keys required
- Uses Hugging Face Transformers via CDN
- Simple and lightweight setup
- Displays sentiment label and confidence score

---

## How It Works

- Loads a **sentiment-analysis pipeline** using Transformers.js
- Automatically selects a lightweight, pre-trained sentiment model
- When the user clicks **Analyze Sentiment**:
  - The text is processed in the browser
  - The sentiment label and confidence score are displayed instantly

---

## Tech Stack

- **JavaScript (ES Modules)**
- **@huggingface/transformers**
- **Pre-trained sentiment analysis model**
- **HTML + CSS**

---

## Project Structure

```text
.
├── index.html
├── main.js
├── styles.css
└── README.md
