import { useState, useEffect, useRef } from "react";
import axios from "axios";
import { marked } from "marked";
import DOMPurify from "dompurify";
import katex from "katex";
import "katex/dist/katex.min.css";
const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [darkMode, setDarkMode] = useState(true);
  const [loadingFirst, setLoadingFirst] = useState(false); 
  const [firstReplyDone, setFirstReplyDone] = useState(false);
  const chatEndRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    // If first reply not done yet, show marquee
    if (!firstReplyDone) {
      setLoadingFirst(true);
    }

    try {
      const res = await axios.post(
        API_URL,
        { prompt: input }
      );
      const botMsg = { sender: "bot", text: res.data.response };
      setMessages((prev) => [...prev, botMsg]);

      if (!firstReplyDone) {
        setFirstReplyDone(true);
        setLoadingFirst(false); // Hide marquee after first reply
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "[ERROR] Something went wrong." },
      ]);
      setLoadingFirst(false);
    }

    setInput("");
  };

  const toggleMode = () => setDarkMode((prev) => !prev);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const renderMessage = (text) => {
    const withLatex = text.replace(
      /\$\$(.*?)\$\$|\$(.*?)\$|\\\((.*?)\\\)|\\\[(.*?)\\\]/gs,
      (match, g1, g2, g3, g4) => {
        const formula = g1 || g2 || g3 || g4;
        try {
          return katex.renderToString(formula, {
            throwOnError: false,
            displayMode: match.startsWith("$$") || match.startsWith("\\["),
          });
        } catch (err) {
          console.error("KaTeX error:", err);
          return match;
        }
      }
    );
    const html = marked.parse(withLatex);
    return { __html: DOMPurify.sanitize(html) };
  };

  return (
    <div
      className={`min-vh-100 ${
        darkMode ? "bg-dark text-white" : "bg-light text-dark"
      }`}
    >
      <div className="container py-5">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            🤖 GemBot <i>(Powered by Gemini 1.5 Flash Model)</i>
          </h2>
          <button
            onClick={toggleMode}
            className="btn btn-outline-secondary"
            style={{ borderRadius: "8px" }}
          >
            {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>

        {/* Marquee for first load */}
        {loadingFirst && (
          <marquee
            style={{
              backgroundColor: darkMode ? "#222" : "#f8f9fa",
              color: darkMode ? "#fff" : "#000",
              padding: "8px",
              borderRadius: "6px",
              marginBottom: "10px",
            }}
          >
            ⏳ Initializing AI model... Please wait for the first response.
          </marquee>
        )}

        {/* Chat Window */}
        <div
          className={`border rounded p-3 mb-3 ${
            darkMode ? "bg-secondary" : "bg-white"
          }`}
          style={{ height: "400px", overflowY: "auto" }}
        >
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`text-${msg.sender === "user" ? "end" : "start"} mb-2`}
            >
              <p style={{ marginBottom: "4px" }}>
                <strong>{msg.sender === "user" ? "👨 You" : "🤖 Bot"}:</strong>
              </p>
              {msg.sender === "bot" ? (
                <div
                  className={`p-2 border rounded ${
                    darkMode ? "bg-dark text-light" : "bg-light text-dark"
                  }`}
                  dangerouslySetInnerHTML={renderMessage(msg.text)}
                />
              ) : (
                <div
                  style={{
                    backgroundColor: darkMode ? "#1f1f1f" : "#f1f1f1",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    display: "inline-block",
                    maxWidth: "80%",
                    whiteSpace: "pre-wrap",
                    wordWrap: "break-word",
                  }}
                >
                  {msg.text}
                </div>
              )}
            </div>
          ))}
          <div ref={chatEndRef} />
        </div>

        {/* Input Form */}
        <form onSubmit={handleSubmit} className="d-flex gap-2">
          <input
            type="text"
            style={{
              backgroundColor: darkMode ? "#2a2a2a" : "#fff",
              color: darkMode ? "#fff" : "#000",
              border: "1px solid",
              borderColor: darkMode ? "#444" : "#ccc",
              padding: "10px 14px",
              borderRadius: "20px",
              flex: 1,
              outline: "none",
            }}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
          />
          <button
            type="submit"
            className="btn btn-primary"
            style={{ borderRadius: "20px", padding: "0 20px" }}
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

export default App;
