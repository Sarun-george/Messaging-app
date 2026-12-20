import React, { useState } from "react";
function Home() {

  const [newChat, setNewChat] = useState((<div className="message-content">
          <h1>Download Messaging App for Windows</h1>
          <p>
            Get the latest version of the Messaging App for Windows and stay
            connected with your friends and family.
          </p>
        </div>));

  return (
    <div className="message-home">
      <div className="home-sidebar">
        <div className="home-sidebar-header">
          <h2>Messaging App</h2>
          <button className="new-chat-btn">+</button>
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
          <a href="#" className="chat-list-item">
            <img  className="chat-avatar" src="../src/assests/profile-avatar/18982.jpg" alt="" />
            <span>Alan</span>
          </a>
          <a href="#" className="chat-list-item">
            <img className="chat-avatar" src="../src/assests/profile-avatar/20737.jpg" alt="" />
            <span>George</span>
          </a>
          <a href="#" className="chat-list-item">
            <img className="chat-avatar"  src="../src/assests/profile-avatar/24300.jpg" alt="" />
            <span>John</span>
          </a>
          <a href="#" className="chat-list-item">
            <img className="chat-avatar" src="../src/assests/profile-avatar/98205.gif" alt="" />
            <span>Jeismar</span>
          </a>
          <a href="#" className="chat-list-item">
            <img className="chat-avatar" src="../src/assests/profile-avatar/42266.jpg" alt="" />
            <span>Gary</span>
          </a>
          <a href="#" className="chat-list-item">
            <img className="chat-avatar" src="../src/assests/profile-avatar/910.jpg" alt="" />
            <span>Geovane</span>
          </a>
        </div>
      </div>
      <div className="home-message-section">
        {/* <div className="message-header">
          
        </div> */}
        {/* <div className="message-body">
          
        </div> */}
        {newChat}
      </div>
    </div>
  );
}

export default Home;
