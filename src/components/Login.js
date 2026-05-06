import { useState } from "react";

const CREDENTIALS = {
  "user@mindwell.com": { password: "user123", role: "user", name: "Patient" },
  "doctor@mindwell.com": { password: "doctor123", role: "doctor", name: "Dr. Meera Sharma" },
};

function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    if (!password.trim()) {
      setError("Please enter your password.");
      return;
    }

    const account = CREDENTIALS[email.toLowerCase().trim()];

    if (!account || account.password !== password) {
      setError("Invalid email or password.");
      return;
    }

    const session = {
      email: email.toLowerCase().trim(),
      role: account.role,
      name: account.name,
    };

    localStorage.setItem("user", JSON.stringify(session));
    setUser(session);
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-logo">
          <span className="auth-logo-mark">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
              <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
              <line x1="9" y1="9" x2="9.01" y2="9"/>
              <line x1="15" y1="9" x2="15.01" y2="9"/>
            </svg>
          </span>
        </div>
        <h2>Sign in to MindWell</h2>
        <p className="auth-subtitle">Enter your credentials to continue</p>

        {error && <div className="auth-error">{error}</div>}

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              placeholder="name@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
          <button type="submit">Sign in</button>
        </form>

        <div className="auth-credentials">
          <p className="auth-credentials-title">Demo credentials</p>
          <div className="auth-credentials-grid">
            <div className="auth-credential-box">
              <span className="auth-credential-role">Patient</span>
              <span>user@mindwell.com</span>
              <span>user123</span>
            </div>
            <div className="auth-credential-box">
              <span className="auth-credential-role">Doctor</span>
              <span>doctor@mindwell.com</span>
              <span>doctor123</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
