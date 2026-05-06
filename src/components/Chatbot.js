import { useState, useEffect, useRef } from "react";

const API_URL = "/api/chat/completions";

function Chatbot({ compact }) {
  const [messages, setMessages] = useState(() =>
    JSON.parse(localStorage.getItem("chat_transcript") || "[]")
  );
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const containerRef = useRef();

  useEffect(() => {
    localStorage.setItem("chat_transcript", JSON.stringify(messages));
    if (containerRef.current)
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
  }, [messages]);

  const send = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { type: "user", text, time: new Date().toLocaleTimeString() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      // Build conversation history in OpenAI format for the API
      const history = updated.map((m) => ({
        role: m.type === "user" ? "user" : "assistant",
        content: m.text,
      }));

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });

      if (!res.ok) throw new Error("API request failed");

      const data = await res.json();
      const botMsg = {
        type: "bot",
        text: data.reply,
        time: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Chat error:", err);
      const errorMsg = {
        type: "bot",
        text: "I am having trouble connecting right now. Please try again in a moment. If you are in crisis, contact emergency services or call 988 (US) or text HOME to 741741.",
        time: new Date().toLocaleTimeString(),
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setMessages([]);
    localStorage.removeItem("chat_transcript");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") send(input);
  };

  const displayMessages = compact ? messages.slice(-8) : messages;

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-icon teal">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div>
          <div className="card-title">Support Chat</div>
          {!compact && <div className="card-desc">AI-powered wellness companion</div>}
        </div>
      </div>

      <div className={`chat-messages${compact ? " compact" : ""}`} ref={containerRef}>
        {displayMessages.length === 0 && !loading && (
          <div className="chat-empty">
            <p>I am here to listen. Tell me what is on your mind.</p>
          </div>
        )}
        {displayMessages.map((m, i) => (
          <div key={i} className={`chat-bubble ${m.type}`}>
            <div className="chat-bubble-content">
              {m.text}
              {!compact && <div className="chat-time">{m.time}</div>}
            </div>
          </div>
        ))}
        {loading && (
          <div className="chat-bubble bot">
            <div className="chat-bubble-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="chat-input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={loading ? "Waiting for response..." : "Type a message..."}
          disabled={loading}
        />
        <button onClick={() => send(input)} disabled={loading || !input.trim()}>
          {loading ? "..." : "Send"}
        </button>
      </div>

      <div className="chat-footer">
        <small>AI-powered. Not a substitute for professional care.</small>
        <button className="btn-outline btn-sm" onClick={clear} disabled={loading}>Clear</button>
      </div>
    </div>
  );
}

export default Chatbot;
