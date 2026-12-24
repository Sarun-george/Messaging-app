import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [editText, setEditText] = useState(false);
  const [name, setName] = useState("Sarun");
  const [about, setAbout] = useState("Can't talk now, only Messaging App");
  const [phoneNumber, setPhoneNumber] = useState("+44987654321");
  const navigate = useNavigate();

  return (
    <div className="profile-container">
        <div className="home-button">
            <button onClick={() => navigate("/home")}>Home</button>
        </div>
      <div className="profile-header">
        <h2>Profile</h2>
      </div>
      <div className="profile-content">
        <div className="profile-avatar-container">
          <img
            className="profile-avatar"
            src="../src/assests/profile-avatar/alex-suprun-ZHvM3XIOHoE-unsplash.jpg"
            alt=""
          />
        </div>
        <div className="profile-details">
          <div className="profile-name">
            {editText ? (
              <input
                value={name}
                onChange={(event) => setName(event.target.value)}
                autoFocus
              />
            ) : (
              <span>{name}</span>
            )}

            <button type="button" onClick={() => setEditText((edit) => !edit)}>
              {editText ? "Save" : "Edit"}
            </button>
          </div>
          <div className="profile-about">
            {editText ? (
              <input
                value={about}
                onChange={(event) => setAbout(event.target.value)}
                autoFocus
              />
            ) : (
              <span>{about}</span>
            )}

            <button type="button" onClick={() => setEditText((edit) => !edit)}>
              {editText ? "Save" : "Edit"}
            </button>
          </div>
          <div className="profile-phone-no">
            {editText ? (
              <input
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.target.value)}
                autoFocus
              />
            ) : (
              <span>{phoneNumber}</span>
            )}

            <button type="button" onClick={() => setEditText((edit) => !edit)}>
              {editText ? "Save" : "Edit"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
