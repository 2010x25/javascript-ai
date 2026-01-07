# Lightweight AI Models in the Browser (JavaScript)

This repository demonstrates how **lightweight AI / NLP models can run directly in the browser using JavaScript**, without any backend services, APIs, or cloud infrastructure.

The examples use **Transformers.js** and **pre-trained Hugging Face models** loaded via CDN and executed fully on the client side.

---

## Purpose of This Repository

The goal is to show that:

- AI models **do not always require servers**
- Small NLP models can run **entirely in the browser**
- JavaScript + modern browsers are capable of real AI inference
- Privacy-first AI is possible (no data leaves the user’s device)

---

## Included Demos

```text
.
├── text-summarization/
│   ├── index.html
│   ├── main.js
│   └── README.md
│
├── sentiment-analysis/
│   ├── index.html
│   ├── main.js
│   └── README.md
│
└── README.md
```

### Text Summarization
- Uses a lightweight T5-based model
- Converts long text into a concise summary
- Runs completely in the browser

### Sentiment Analysis
- Classifies text as POSITIVE or NEGATIVE
- Displays confidence score
- Fully client-side inference

---

## How Browser-Based AI Works

1. JavaScript loads a pre-trained model via CDN
2. The model is cached by the browser
3. Inference runs using WASM / CPU (or WebGPU when available)
4. User input never leaves the browser

---

## Tech Stack

- JavaScript (ES Modules)
- Transformers.js
- Hugging Face pre-trained models
- HTML / CSS
- Node.js http-server

---

## Running the Demos Locally

### Install http-server
```bash
npm install -g http-server
```

### Start the server
```bash
http-server
```

### Open in browser
```
http://localhost:8080
```

---

## Benefits

- Privacy-first
- Zero backend cost
- Low latency
- Offline after first load
- Ideal for demos & POCs

---

## Limitations

- Not suitable for large models
- Device-dependent performance
- Initial model download time