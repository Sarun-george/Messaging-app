function Settings() {

    function profileSettings(){
        
    }

  return (
    <div className="settings-container">
      <div className="settings-sidebar">
        <div className="settings-header">
          <h2>App Settings</h2>
        </div>
        <div className="settings-list">
          <button
            className="chat-list-item"
            onClick={() => profileSettings}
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
      <div className="settings-content"></div>
    </div>
  );
}

export default Settings;
