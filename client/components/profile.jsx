import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [editText, setEditText] = useState(false);
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
  async function loadProfile() {
    try {
      const response = await fetch("http://localhost:5000/api/me", {
        credentials: "include",
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Could not load profile");
      }

      setName(result.user.username ?? "");
      setAbout(result.user.about ?? "");
      setPhoneNumber(result.user.mobile_number ?? "");
    } catch (error) {
      console.error("Could not load profile:", error);
    }
  }

  loadProfile();
}, []);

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
            src="../src/assets/profile-avatar/alex-suprun-ZHvM3XIOHoE-unsplash.jpg"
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
