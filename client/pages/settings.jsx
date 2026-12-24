import { useState } from "react";
import Profile from "../components/profile";

function Settings() {

    const [ProfileOpen, SetProfileOpen] = useState(false);

    // function profileSettings (){
    //     SetProfileOpen()
    // }

  return (
    <div className="settings-container">
      <div className="settings-sidebar">
        <div className="settings-header">
          <h2>App Settings</h2>
        </div>
        <div className="settings-list">
          <button
            className="chat-list-item"
            onClick={() => SetProfileOpen((open) => !open)}
          >
            <img
              className="chat-avatar"
              src="../src/assests/logos/user.png"
              alt=""
            />
            <span>Profile</span>
          </button>
        </div>
      </div>
      <div className="settings-content">
          {ProfileOpen && (
             <Profile/>
          )}
      </div>
    </div>
  );
}

export default Settings;
