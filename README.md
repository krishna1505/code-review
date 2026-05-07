# 🤖 AI-Powered Code Reviewer

> An intelligent code review tool built with the MERN stack and Google Generative AI — analyze, review, and improve your code in real time.

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google_Gemini-4285F4?style=for-the-badge&logo=google&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Live](https://img.shields.io/badge/Live-🚀_View_Demo-brightgreen?style=for-the-badge)

---

## 🌐 Live Demo

> 🔗 **[https://code-review-frontend-tnlj.onrender.com/](https://code-review-frontend-tnlj.onrender.com/)**

> ⚠️ **Note:** The app is hosted on Render's free tier. It may take **30–60 seconds** to wake up on the first load. Please be patient!

---

## 📖 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [How It Works](#-how-it-works)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🔍 Overview

**AI Code Reviewer** is a full-stack web application that leverages Google's Generative AI (Gemini) to provide instant, intelligent feedback on your code. Paste any code snippet, hit review, and get detailed analysis covering bugs, best practices, performance improvements, and style suggestions — all rendered with beautiful syntax highlighting and Markdown formatting.

Whether you're a beginner looking to learn or a professional doing a quick sanity check, this tool makes code review fast, accessible, and AI-assisted.

---

## ✨ Features

- 🧠 **AI-Powered Reviews** — Integrates Google Generative AI (Gemini) to analyze code deeply
- 🎨 **Syntax Highlighting** — PrismJS-powered editor for a clean coding experience
- 📝 **Markdown Rendering** — AI responses rendered with full Markdown and code block support
- ⚡ **Vite + React 19** — Blazing-fast frontend with the latest React features
- 🔒 **CORS Configured** — Secure cross-origin setup between frontend and backend
- 📡 **RESTful API** — Clean POST-based API for code submission and review
- 📱 **Responsive UI** — Works across desktop and tablet screens

---

## 🛠 Tech Stack

### Frontend
| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| Axios | HTTP client for API calls |
| react-simple-code-editor | In-browser code editor |
| PrismJS | Syntax highlighting |
| react-markdown + rehype-highlight | Markdown + code rendering in AI responses |
| marked | Markdown parser |
| highlight.js | Additional code highlighting |

### Backend
| Technology | Purpose |
|---|---|
| Node.js + Express | Server & REST API |
| Google Generative AI SDK | AI model integration (Gemini) |
| CORS | Cross-Origin Resource Sharing |
| dotenv | Environment variable management |

---

## 📁 Project Structure

```
ai-code-reviewer/
├── backend/
│   ├── src/
│   │   ├── app.js              # Express app setup & CORS config
│   │   ├── routes/
│   │   │   └── ai.routes.js    # AI review endpoint
│   │   └── controllers/
│   │       └── ai.controller.js # Gemini API logic
│   ├── .env                    # Environment variables (not committed)
│   ├── package.json
│   └── server.js               # Entry point
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx             # Main component with editor & response panel
│   │   ├── App.css             # Layout & styling
│   │   └── main.jsx            # React entry point
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9+
- A Google Generative AI API key ([Get one here](https://makersuite.google.com/app/apikey))

---

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/ai-code-reviewer.git
cd ai-code-reviewer
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:

```env
GOOGLE_GEMINI_API_KEY=your_api_key_here
PORT=5000
```

Start the backend server:

```bash
npm run dev
# Server running at http://localhost:3000
```

### 3. Set Up the Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
# App running at http://localhost:5173
```

Now open [http://localhost:5173](http://localhost:5173) in your browser. 🎉

---

## 🔐 Environment Variables

| Variable | Description | Required |
|---|---|---|
| `GOOGLE_GEMINI_API_KEY` | Your Google Generative AI API key | ✅ Yes |
| `PORT` | Port for the Express server (default: 5000) | ❌ Optional |

> ⚠️ **Never commit your `.env` file.** It is already listed in `.gitignore`.

---

## 📡 API Reference

### POST `/ai/get-review`

Submit code for AI review.

**Request Body:**

```json
{
  "code": "function add(a, b) { return a + b; }"
}
```

**Response:**

```json
{
  "review": "## Code Review\n\nYour function looks clean! Here are some suggestions...\n\n..."
}
```

**Status Codes:**

| Code | Meaning |
|---|---|
| `200` | Review generated successfully |
| `400` | Missing or invalid `code` field |
| `500` | Internal server error / AI API failure |

---

## ⚙️ How It Works

```
User types code
      │
      ▼
React Editor (PrismJS highlighted)
      │
      │  POST /ai/get-review
      ▼
Express Server
      │
      │  Sends prompt to Gemini API
      ▼
Google Generative AI (Gemini)
      │
      │  Returns Markdown review
      ▼
Frontend renders with react-markdown
      │
      ▼
User sees formatted AI review with syntax-highlighted suggestions
```

1. The user types or pastes code into the editor (powered by `react-simple-code-editor` + PrismJS).
2. On clicking **Review**, an Axios POST request is sent to the Express backend.
3. The backend constructs a prompt and forwards it to Google Gemini via the `@google/generative-ai` SDK.
4. Gemini returns a detailed Markdown-formatted review.
5. The frontend renders the response using `react-markdown` with `rehype-highlight` for code block styling.

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

```bash
# Fork the repo, then:
git checkout -b feature/your-feature-name
git commit -m "feat: add your feature"
git push origin feature/your-feature-name
# Open a Pull Request
```

Please follow conventional commits and keep PRs focused on a single change.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👨‍💻 Author

Built with ❤️ as a full-stack AI integration learning project.

> **Star ⭐ this repo if you found it helpful!**
