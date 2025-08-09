# GemBot Chatbot 🤖

A modern AI-powered chatbot built with **Google Gemini 1.5 Flash model**, featuring a **FastAPI** backend and a sleek **React + Vite** frontend.  

---

## 🚀 Project Overview

GemBot is a conversational AI chatbot that leverages Google’s Gemini generative AI API to respond to user prompts with natural language, math rendering (via LaTeX/KaTeX), and markdown formatting for rich, interactive chat messages.

This project demonstrates:  
- Integration of Google Gemini generative AI with Python FastAPI  
- Asynchronous backend processing for smooth user experience  
- Frontend built using React and Vite with dark/light mode toggle  
- Rendering of LaTeX math formulas using KaTeX in chat responses  
- Secure environment variable management and CORS configuration  
- Deployment-ready setup with backend hosting on Render and frontend on Netlify  

---

## 📦 Tech Stack

| Technology       | Purpose                              |
|------------------|------------------------------------|
| FastAPI          | Backend API server                  |
| Google Gemini AI | Generative AI for chatbot responses|
| React + Vite     | Frontend SPA                       |
| KaTeX            | LaTeX math rendering                |
| Axios            | HTTP client for frontend-backend calls |
| dotenv           | Environment variable management     |
| Render           | Backend deployment platform         |
| Netlify          | Frontend deployment platform        |

---

## 🔧 Features

- 💬 Interactive chat UI with user & bot messages  
- 🌓 Dark mode toggle for comfortable viewing  
- ✍️ Markdown support and sanitization for safe rich text  
- 🧮 LaTeX math rendering inside chat bubbles  
- ⏳ Loading marquee during first slow response  
- 🔒 Secure API key & environment variable handling  
- 🔄 Automatic scrolling on new messages  
- ⚙️ CORS enabled to allow frontend-backend communication  

---

## 📁 Project Structure

```

/backend             # FastAPI backend code
├── main.py        # API server and chatbot logic
├── .env           # Environment variables (excluded from git)
/frontend            # React + Vite frontend code
├── src/
├── public/
├── .env           # Frontend environment variables (excluded from git)
README.md            # Project documentation

````

---

## ⚙️ Getting Started

### Prerequisites

- Python 3.9+  
- Node.js 16+  
- Google Gemini API key (set as `GEMINI_API_KEY` in backend `.env`)  

### Installation

#### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows use `. venv\Scripts\activate`
pip install -r requirements.txt
````

Set your API key in `.env`:

```
GEMINI_API_KEY=your_google_gemini_api_key_here
```

Run the FastAPI server:

```bash
uvicorn main:app --reload
```

#### Frontend

```bash
cd frontend
npm install
```

Set your API URL in `.env`:

```
VITE_API_URL=http://localhost:8000/chat
```

Start the React dev server:

```bash
npm run dev
```

---

## 🚀 Deployment

* Backend hosted on [Render](https://render.com) or your preferred provider
* Frontend deployed on [Netlify](https://netlify.com) (or similar)
* Remember to update CORS `allow_origins` in backend for production frontend URL
* Use environment variables on deployment platforms for API keys and URLs

---

## 💡 Usage

* Type a message in the chat input
* Press **Send**
* See AI-generated responses with markdown and LaTeX rendering
* Toggle between dark and light mode

---

## 🤝 Contributing

Contributions and feedback are welcome! Feel free to open issues or submit pull requests.

---

## 🔗 Links

* Live Demo: [https://gembot-chatbot-by-najib.netlify.app](https://gembot-chatbot-by-najib.netlify.app)
* GitHub Repo: [https://github.com/najibulazam/gembot-chatbot](https://github.com/najibulazam/gembot-chatbot)

---

## 🙏 Acknowledgements

* Google Gemini API for powerful AI generation
* FastAPI and React communities for great frameworks
* KaTeX for seamless math rendering


