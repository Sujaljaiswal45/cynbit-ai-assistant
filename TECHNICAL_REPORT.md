# Technical Project Report
## Cynbit AI-Powered Website Assistant

**Submitted by:** Sujal Jaiswal  
**Project:** Cynbit Website Improvement  
**Role:** Full Stack Developer Intern Assessment  
**Date:** 17 December 2026

---

## 1. Project Overview

The Cynbit AI Website Assistant is a full-stack web application designed to help website visitors access information about Cynbit through an interactive AI-powered chatbot.

The application uses Google's Gemini AI to generate conversational responses based on a company-specific knowledge base.

The project was developed as a standalone prototype demonstrating how an AI-powered assistant could be integrated into Cynbit's website to improve user interaction and make company information easier to access.

## 2. Problem Statement

Website visitors may need to navigate multiple pages or sections to find information about a company's services, products, career opportunities, and other details.

An AI-powered website assistant can simplify this process by allowing visitors to ask questions directly and receive conversational responses.

To address this opportunity, I developed an AI chatbot that provides visitors with a simple and interactive way to explore information about Cynbit.

## 3. Proposed Solution

I developed a responsive AI-powered chatbot that allows users to:

- Ask questions about Cynbit.
- Explore company services and products.
- Get information about career and internship opportunities.
- Receive conversational AI-generated responses.
- Ask follow-up questions using conversation context.

The application also includes:

- Suggested questions for quick interaction.
- Animated typing indicator.
- Automatic scrolling to the latest message.
- Markdown-formatted responses.
- Clear chat functionality.
- Error handling with a retry option.
- Responsive design for desktop and mobile devices.

## 4. Technology Stack

### Frontend
- **React.js:** Building the interactive user interface.
- **Vite:** Frontend development and build tooling.
- **JavaScript:** Application logic and API communication.
- **CSS:** Responsive design and styling.
- **React Markdown:** Rendering formatted AI responses.
- **Lucide React:** Interface icons.

### Backend
- **Node.js:** Server-side JavaScript runtime.
- **Express.js:** Creating the backend API.
- **Google Gemini API:** Generating AI responses.
- **dotenv:** Managing environment variables.
- **CORS:** Managing frontend-backend cross-origin communication.

### Deployment and Version Control
- **Vercel:** Frontend deployment.
- **Render:** Backend deployment.
- **GitHub:** Source code hosting and version control.

## 5. System Architecture

The application follows a client-server architecture.

1. The user enters a question in the React frontend.
2. The frontend sends the message and conversation history to the Express backend.
3. The backend combines the user's question with the company knowledge base and conversation context.
4. The backend sends the prepared prompt to the Gemini API.
5. Gemini generates a response.
6. The backend returns the response to the frontend.
7. The frontend displays the answer in the chat interface.

## 6. Implementation Details

### AI Integration
Integrated Google's Gemini API through the Node.js backend to generate responses to user questions.

### Company Knowledge Base
Created a dedicated knowledge base containing company-related information to help the assistant answer questions relevant to Cynbit.

### Conversation Context
Implemented conversation history so the assistant can use recent messages when responding to follow-up questions.

### User Interface
Designed a responsive chat interface with a clean layout, suggested questions, message bubbles, and Markdown-formatted responses.

### Error Handling
Implemented loading indicators and error handling. When a request fails, users can retry the previous question.

### Security Considerations
- The Gemini API key is stored as a backend environment variable on Render.
- The API key is not exposed in frontend code.
- Environment files containing sensitive credentials are excluded from Git tracking.
- The backend validates incoming messages and limits the size of requests.

## 7. Testing and Results

The application was tested during local development and after deployment.

The following functionality was checked:

| Test | Result |
|---|---|
| Basic chatbot questions | Successful |
| Company-related questions | Successful |
| Long AI responses | Successful |
| Markdown formatting | Successful |
| Automatic scrolling | Successful |
| Mobile responsiveness | Successful |
| Loading animation | Successful |
| Frontend-backend communication | Successful |
| Clear chat functionality | Successful |
| Live deployment | Successful |
| Error handling and retry option | Implemented |

The frontend and backend are publicly deployed and communicate successfully.

## 8. Limitations

The current implementation has a few limitations:

- Response accuracy depends on the information available in the company knowledge base.
- AI-generated responses may occasionally contain inaccurate information.
- Chat history is not permanently stored between sessions.
- The backend hosted on Render's free tier may experience cold starts after periods of inactivity.
- The knowledge base currently requires manual updates when company information changes.

## 9. Deployment Links

**Live Application:**  
https://cynbit-ai-assistant-inky.vercel.app/

**Backend API:**  
https://cynbit-ai-assistant-usrk.onrender.com/

**GitHub Repository:**  
https://github.com/Sujaljaiswal45/cynbit-ai-assistant

## 10. Future Improvements

Some improvements that could be introduced in future versions include:

- Persistent chat history.
- An admin interface for updating company information.
- Improved knowledge retrieval and response accuracy.
- Analytics to understand frequently asked questions.
- Additional website integration options.
- Better monitoring of chatbot performance and API errors.

## 11. Conclusion

This project demonstrates the development and deployment of a full-stack AI-powered website assistant.

Through this project, I implemented a React frontend, an Express backend, Gemini AI integration, a company-specific knowledge base, responsive UI features, error handling, and cloud deployment.

The project provided practical experience in API integration, frontend-backend communication, security considerations, version control, and deployment.

The final application is publicly accessible and demonstrates a practical approach to improving website interaction through AI-powered assistance.

---

**Submitted by:**  
Sujal Jaiswal  
Full Stack Developer Intern Assessment – Cynbit