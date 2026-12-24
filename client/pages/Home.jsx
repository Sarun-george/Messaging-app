import { useState } from "react";
import ChatSession from "../components/chat-session";
import { useNavigate } from "react-router-dom";

function Home() {
  const [selectedName, setSelectedName] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const navigate = useNavigate();

  function NewChatClick(name) {
    setSelectedName(name);
  }


  return (
    <div className="message-home">
      <div className="home-sidebar">
        <div className="home-sidebar-header">
          <div className="home-sidebar-logo">
            <h2>Messaging App</h2>
          </div>
          <div className="home-sidebar-btns">
            <button className="new-chat-btn">+</button>
            <div className="App-settings">
                <button
              className="settings-btn"
              type="button"
              aria-expanded={settingsOpen}
              aria-label="More options"
              onClick={() => setSettingsOpen((open) => !open)}
            >
              ⋮
            </button>
            {settingsOpen && (
            <div className="settings-dropdown-menu">
              <button onClick={() => navigate("/settings")} type="button">Settings</button>
            </div>
          )}
            </div>
          </div>
        </div>
        <div className="chat-search-section">
          <input
            id="chat-search"
            type="text"
            size="50"
            placeholder=" ⌕ Search or start a new chat"
          />
        </div>
        <div className="chat-list">
          <button
            className="chat-list-item"
            onClick={() => NewChatClick("Alan")}
          >
            <img
              className="chat-avatar"
              src="../src/assests/profile-avatar/18982.jpg"
              alt=""
            />
            <span>Alan</span>
          </button>
          <button
            className="chat-list-item"
            onClick={() => NewChatClick("George")}
          >
            <img
              className="chat-avatar"
              src="../src/assests/profile-avatar/20737.jpg"
              alt=""
            />
            <span>George</span>
          </button>
          <button
            className="chat-list-item"
            onClick={() => NewChatClick("John")}
          >
            <img
              className="chat-avatar"
              src="../src/assests/profile-avatar/24300.jpg"
              alt=""
            />
            <span>John</span>
          </button>
          <button
            className="chat-list-item"
            onClick={() => NewChatClick("Jeismar")}
          >
            <img
              className="chat-avatar"
              src="../src/assests/profile-avatar/98205.gif"
              alt=""
            />
            <span>Jeismar</span>
          </button>
          <button
            className="chat-list-item"
            onClick={() => NewChatClick("Gary")}
          >
            <img
              className="chat-avatar"
              src="../src/assests/profile-avatar/42266.jpg"
              alt=""
            />
            <span>Gary</span>
          </button>
          <button
            className="chat-list-item"
            onClick={() => NewChatClick("Geovane")}
          >
            <img
              className="chat-avatar"
              src="../src/assests/profile-avatar/910.jpg"
              alt=""
            />
            <span>Geovane</span>
          </button>
        </div>
      </div>
      <div className="home-message-section">
        {selectedName === null ? (
          <div className="message-content">
            <h1>Download Messaging App for Windows</h1>
            <p>
              Get the latest version of the Messaging App for Windows and stay
              connected with your friends and family.
            </p>
          </div>
        ) : (
          <ChatSession name={selectedName} />
        )}
      </div>
    </div>
  );
}

export default Home;
