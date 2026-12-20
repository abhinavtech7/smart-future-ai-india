
import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [message, setMessage] = useState("");
  const [chats, setChats] = useState([]);
  const [activeChat, setActiveChat] = useState(0);
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  const currentMessages = chats[activeChat]?.messages || [];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chats, loading]);

  function newChat() {
    setChats((prev) => [
      ...prev,
      { id: Date.now(), title: "New Chat", messages: [] },
    ]);
    setActiveChat(chats.length);
    setMessage("");
  }

  async function sendMessage() {
    const text = message.trim();
    if (!text || loading) return;

    let chatIndex = activeChat;
    let updatedChats = [...chats];

    if (!updatedChats[chatIndex]) {
      updatedChats.push({
        id: Date.now(),
        title: text.slice(0, 30),
        messages: [],
      });
      chatIndex = updatedChats.length - 1;
      setActiveChat(chatIndex);
    }

    updatedChats[chatIndex] = {
      ...updatedChats[chatIndex],
      title:
        updatedChats[chatIndex].messages.length === 0
          ? text.slice(0, 30)
          : updatedChats[chatIndex].title,
      messages: [
        ...updatedChats[chatIndex].messages,
        { text, sender: "user" },
      ],
    };

    setChats(updatedChats);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });

      const raw = await response.text();
      let data;

      try {
        data = JSON.parse(raw);
      } catch {
        throw new Error("Invalid server response. Check backend.");
      }

      if (!response.ok) {
        throw new Error(data.error || "AI request failed.");
      }

      setChats((prev) =>
        prev.map((chat, index) =>
          index === chatIndex
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  { text: data.reply || "No reply received.", sender: "ai" },
                ],
              }
            : chat
        )
      );
    } catch (error) {
      setChats((prev) =>
        prev.map((chat, index) =>
          index === chatIndex
            ? {
                ...chat,
                messages: [
                  ...chat.messages,
                  { text: error.message, sender: "ai" },
                ],
              }
            : chat
        )
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <h2 className="logo">✦ Smart Future AI</h2>
        <button className="new-chat" onClick={newChat}>+ New Chat</button>
        <p className="history-title">RECENT CHATS</p>
        {chats.map((chat, index) => (
          <button
            key={chat.id}
            className={`history-item ${activeChat === index ? "selected" : ""}`}
            onClick={() => setActiveChat(index)}
          >
            💬 {chat.title}
          </button>
        ))}
        <div className="sidebar-bottom">✦ SMART FUTURE AI INDIA<br />Version 2.0</div>
      </aside>

      <main className="main">
        <header className="topbar">
          <h3>Smart Future AI India</h3>
          <span className="status">● Online</span>
        </header>

        <section className="chat">
          {currentMessages.length === 0 ? (
            <div className="welcome">
              <div className="welcome-icon">✦</div>
              <h1>Welcome to Smart Future AI</h1>
              <h2>How can I help you today?</h2>
              <p>Your intelligent AI assistant for learning and creativity.</p>
            </div>
          ) : (
            <div className="messages">
              {currentMessages.map((msg, index) => (
                <div className={`message-row ${msg.sender}`} key={index}>
                  <div className="user-avatar">
                    {msg.sender === "user" ? "You" : "✦"}
                  </div>
                  <div className="message">
                    {msg.text}
                    {msg.sender === "ai" && (
                      <button
                        className="copy-button"
                        onClick={() => navigator.clipboard.writeText(msg.text)}
                      >
                        Copy
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {loading && (
            <div className="message-row ai">
              <div className="user-avatar">✦</div>
              <div className="message">Thinking...</div>
            </div>
          )}
          <div ref={endRef} />
        </section>

        <div className="bottom-area">
          <div className="input-area">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Message Smart Future AI..."
              disabled={loading}
            />
            <button
              className="send-button"
              onClick={sendMessage}
              disabled={!message.trim() || loading}
            >
              ➤
            </button>
          </div>
          <footer>AI can make mistakes. Verify important information.</footer>
        </div>
      </main>
    </div>
  );
}

export default App;
