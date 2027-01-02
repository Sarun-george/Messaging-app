import { useState, useEffect } from "react";

function ChatSession({ name, recipientId }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [messages, setMessages] = useState([]);

  async function sendMessage(event) {
    event.preventDefault();

    const content = messageText.trim();
    if (!content) return;

    try {
      const response = await fetch("http://localhost:5000/api/messages", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recipientId, content }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Could not send message");
      }
      setMessages((current) => [...current, result.message]);
      setMessageText("");
    } catch (error) {
      console.error("Could not send message:", error);
    }
  }

  useEffect(() => {
    async function fetchMessages() {
      try {
        const response = await fetch(
          `http://localhost:5000/api/messages/${recipientId}`,
          {
            method: "GET",
            credentials: "include",
          },
        );

        const result = await response.json();
        if (!response.ok) {
          throw new Error(result.message || "Could not fetch messages");
        }

        setMessages(result.messages);
      } catch (error) {
        console.error("Could not fetch messages:", error);
      }
    }
    fetchMessages();
  }, [recipientId]);

  return (
    <div className="chat-session">
      <div className="message-header">
        <img className="chat-session-avatar" src="" alt="" />
        <h1>{name}</h1>
      </div>
      <div className="message-body">
        {messages.map((message) => (
          <div key={message.id} className="message">
            <p>{message.content}</p>
          </div>
        ))}
      </div>
      <form className="chat-text" onSubmit={sendMessage}>
        <div className="chat-file-upload">
          <button
            type="button"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            +
          </button>

          {menuOpen && (
            <div className="chat-dropdown-menu">
              <button type="button">Photo</button>
              <button type="button">Location</button>
              <button type="button">Contact</button>
              <button type="button">Document</button>
            </div>
          )}
        </div>
        <div className="chat-type">
          <textarea
            id="chat-text"
            placeholder="Type a message..."
            aria-label="Message"
            rows={1}
            value={messageText}
            onChange={(event) => setMessageText(event.target.value)}
          />
        </div>
        <div className="chat-send">
          <button type="submit" aria-label="Send message">
            ➤
          </button>
        </div>
      </form>
    </div>
  );
}

export default ChatSession;
