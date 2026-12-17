
import { useState, useEffect, useRef } from "react";
import {
  Bot,
  Send,
  Sparkles,
  User,
  RefreshCcw
} from "lucide-react";
import "./App.css";
import ReactMarkdown from "react-markdown";

const suggestions = [
  "What services does Cynbit offer?",
  "Tell me about Cynbit's products",
  "Are there any internship opportunities?",
  "How can I contact Cynbit?"
];

function App() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hello! Welcome to Cynbit. I'm your AI assistant. How can I help you today?"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);
  const isInitialRender = useRef(true);

  // Automatic scrolling
  useEffect(() => {
    if (isInitialRender.current) {
      isInitialRender.current = false;
      return;
    }

    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end"
    });
  }, [messages, loading]);

  // Clear conversation
  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        text: "Hello! Welcome to Cynbit. I'm your AI assistant. How can I help you today?"
      }
    ]);

    setInput("");
  };

  // Send message and retry failed requests
  const sendMessage = async (text, isRetry = false) => {
    const message = text.trim();

    if (!message || loading) return;

    let updatedMessages;

    if (isRetry) {
      // Remove the previous failed response
      updatedMessages = messages.filter(
        (item) => !item.failed
      );
    } else {
      // Add new user message
      updatedMessages = [
        ...messages,
        {
          role: "user",
          text: message
        }
      ];

      setInput("");
    }

    setMessages(updatedMessages);
    setLoading(true);

    try {
      const response = await fetch(
        "https://cynbit-ai-assistant-usrk.onrender.com/api/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: message,
            history: updatedMessages.slice(-10)
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Something went wrong."
        );
      }

      // Add AI response
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.reply
        }
      ]);

    } catch (error) {
      console.error("Chat Error:", error);

      // Add error message with retry option
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "I couldn't connect to the AI service. Please try again.",
          failed: true
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <div className="chat-container">

        {/* Header */}
        <header className="chat-header">

          <div className="brand">
            <div className="brand-icon">
              <Bot size={25} />
            </div>

            <div>
              <h2>Cynbit AI</h2>
              <span>Website Assistant</span>
            </div>
          </div>

          <div className="header-actions">

            <button
              className="clear-chat"
              onClick={clearChat}
              disabled={loading}
              title="Clear conversation"
            >
              <RefreshCcw size={16} />
              Clear Chat
            </button>

            <div className="online">
              <span className="dot"></span>
              Online
            </div>

          </div>
        </header>

        {/* Chat Body */}
        <main className="chat-body">

          <div className="welcome">
            <Sparkles size={25} />

            <h1>How can I help you?</h1>

            <p>
              Ask me about Cynbit's services,
              products and career opportunities.
            </p>
          </div>

          {/* Suggested Questions */}
          <div className="suggestions">

            {suggestions.map((item) => (
              <button
                key={item}
                onClick={() => sendMessage(item)}
                disabled={loading}
              >
                {item}
              </button>
            ))}

          </div>

          {/* Messages */}
          <div className="messages">

            {messages.map((message, index) => (

              <div
                key={index}
                className={`message ${message.role}`}
              >

                <div className="avatar">
                  {message.role === "assistant"
                    ? <Bot size={19} />
                    : <User size={19} />
                  }
                </div>

                <div className="message-text">

                  <ReactMarkdown>
                    {message.text}
                  </ReactMarkdown>

                  {/* Retry Button */}
                  {message.failed && (
                    <button
                      className="retry-button"
                      onClick={() =>
                        sendMessage(
                          messages
                            .filter(item => item.role === "user")
                            .slice(-1)[0]?.text || "",
                          true
                        )
                      }
                      disabled={loading}
                    >
                      <RefreshCcw size={13} />
                      Try Again
                    </button>
                  )}

                </div>

              </div>

            ))}

            {/* Animated Typing Indicator */}
            {loading && (

              <div className="message assistant typing-message">

                <div className="avatar">
                  <Bot size={19} />
                </div>

                <div className="message-text typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>

              </div>

            )}

            <div ref={messagesEndRef} />

          </div>

        </main>

        {/* Input Area */}
        <form
          className="chat-input"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
        >

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask Cynbit AI anything..."
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !input.trim()}
          >
            <Send size={19} />
          </button>

        </form>

        {/* Footer */}
        <footer>
          <RefreshCcw size={13} />
          Cynbit AI Assistant
        </footer>

      </div>
    </div>
  );
}

export default App;
