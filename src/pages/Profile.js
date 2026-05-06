import { useState, useEffect } from "react";

function Profile() {
  const [name, setName] = useState(localStorage.getItem("displayName") || "");
  const [dark, setDark] = useState(localStorage.getItem("darkMode") === "1");
  const [feedback, setFeedback] = useState("");
  const session = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    document.body.classList.toggle("dark", dark);
    localStorage.setItem("darkMode", dark ? "1" : "0");
  }, [dark]);

  const save = () => {
    localStorage.setItem("displayName", name);
    setFeedback("Preferences saved");
    setTimeout(() => setFeedback(""), 2500);
  };

  return (
    <div className="profile-container">
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>Profile</h2>

      <div className="profile-card">
        <div className="profile-avatar">
          {name ? name.charAt(0).toUpperCase() : session.name ? session.name.charAt(0).toUpperCase() : "?"}
        </div>

        <div className="profile-form">
          <div className="form-group">
            <label htmlFor="display-name">Display name</label>
            <input
              id="display-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="How should we address you?"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input value={session.email || ""} disabled style={{ opacity: 0.6, cursor: "not-allowed" }} />
          </div>

          <div className="form-group">
            <label>Role</label>
            <input
              value={session.role === "doctor" ? "Doctor" : "Patient"}
              disabled
              style={{ opacity: 0.6, cursor: "not-allowed" }}
            />
          </div>

          <div className="toggle-row">
            <label htmlFor="dark-toggle" style={{ margin: 0 }}>Dark mode</label>
            <input
              id="dark-toggle"
              type="checkbox"
              checked={dark}
              onChange={(e) => setDark(e.target.checked)}
            />
          </div>

          <button onClick={save} className="btn-block">Save preferences</button>

          {feedback && (
            <span className="inline-feedback success" style={{ textAlign: "center", display: "block" }}>
              {feedback}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Profile;
