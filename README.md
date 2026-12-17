# Cynbit AI Assistant

An AI-powered website assistant built using React, Node.js and Express, integrated with Google's Gemini AI.

The assistant helps website visitors explore information about Cynbit through a simple, interactive chat interface.

## Live Demo

**Frontend:** https://cynbit-ai-assistant-inky.vercel.app/

**Backend API:** https://cynbit-ai-assistant-usrk.onrender.com/

## GitHub Repository

https://github.com/Sujaljaiswal45/cynbit-ai-assistant

## Features

- AI-powered conversational chatbot using Google Gemini.
- Context-aware responses using conversation history.
- Company-specific knowledge base.
- Suggested questions for quick interaction.
- Markdown-formatted AI responses.
- Automatic scrolling to the latest message.
- Animated typing indicator.
- Error handling with a retry option.
- Clear chat functionality.
- Responsive interface for desktop and mobile devices.

## Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- React Markdown
- Lucide React

### Backend
- Node.js
- Express.js
- Google Gemini API
- CORS
- dotenv

### Deployment
- Vercel – Frontend hosting
- Render – Backend hosting
- GitHub – Version control

## Project Structure

```text
cynbit-ai-assistant/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── index.html
│
├── server/
│   ├── server.js
│   ├── knowledgeBase.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Sujaljaiswal45/cynbit-ai-assistant.git
```

### 2. Set up the backend

```bash
cd cynbit-ai-assistant/server
npm install
```

Create a `.env` file inside the `server` directory:

```env
GEMINI_API_KEY=your_gemini_api_key
CLIENT_URL=http://localhost:5173
PORT=5000
```

Add your own Gemini API key. Never share or commit your API key.

Start the backend:

```bash
npm run dev
```

### 3. Set up the frontend

Open another terminal:

```bash
cd cynbit-ai-assistant/client
npm install
npm run dev
```

Open the local development URL shown in your terminal.

## API Endpoint

### POST `/api/chat`

Accepts a user message and optional conversation history.

Example request:

```json
{
  "message": "What services does Cynbit offer?",
  "history": []
}
```

The API returns an AI-generated response.

## Deployment

- Frontend deployed on Vercel.
- Backend deployed on Render.
- Gemini API key configured as a secure environment variable on the backend hosting service.
- CORS configured to allow the deployed frontend and local development origin.

## Future Improvements

- Add persistent chat history.
- Add user authentication.
- Introduce an admin panel to manage the knowledge base.
- Improve response accuracy with regularly updated company information.
- Add analytics to understand frequently asked questions.

## Author

**Sujal Jaiswal**

GitHub: https://github.com/Sujaljaiswal45



Built as a full-stack AI assistant project for the Cynbit Full Stack Developer Internship assessment.