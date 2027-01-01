import { useState } from "react";
import ChatSession from "../components/chat-session";
import ChatList from "../components/chat-list";
import { useNavigate } from "react-router-dom";

function Home() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);
  const navigate = useNavigate();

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
          <ChatList onPersonClick={setSelectedPerson}/>
        </div>
      </div>
      <div className="home-message-section">
        {selectedPerson === null ? (
          <div className="message-content">
            <h1>Download Messaging App for Windows</h1>
            <p>
              Get the latest version of the Messaging App for Windows and stay
              connected with your friends and family.
            </p>
          </div>
        ) : (
          <ChatSession name={selectedPerson.username}
            recipientId={selectedPerson.id}
           />
        )}
      </div>
    </div>
  );
}

export default Home;
