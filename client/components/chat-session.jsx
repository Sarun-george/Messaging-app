import { useState } from "react";

function ChatSession({ name }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="chat-session">
      <div className="message-header">
        <img className="chat-session-avatar" src="" alt="" />
        <h1>{name}</h1>
      </div>
      <div className="message-body"></div>
      <div className="chat-text">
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
          />
        </div>
        <div className="chat-send">
          <button type="submit" aria-label="Send message">
            ➤
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatSession;
