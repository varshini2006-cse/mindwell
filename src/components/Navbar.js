import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

function Navbar({ user, setUser }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const linkClass = (path) =>
    location.pathname === path ? "active" : "";

  const isDoctor = user && user.role === "doctor";

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link
          to={isDoctor ? "/doctor" : "/dashboard"}
          style={{ textDecoration: "none" }}
        >
          <h2 className="brand">
            <span className="brand-icon">
              <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M8 14s1.5 2 4 2 4-2 4-2" strokeLinecap="round" strokeLinejoin="round"/>
                <line x1="9" y1="9" x2="9.01" y2="9" strokeLinecap="round"/>
                <line x1="15" y1="9" x2="15.01" y2="9" strokeLinecap="round"/>
              </svg>
            </span>
            MindWell
          </h2>
        </Link>
        {user && (
          <>
            <button
              className="nav-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? "\u2715" : "\u2630"}
            </button>
            <div className={`nav-links${menuOpen ? " open" : ""}`}>
              {isDoctor ? (
                <>
                  <Link to="/doctor" className={linkClass("/doctor")} onClick={() => setMenuOpen(false)}>Dashboard</Link>
                  <Link to="/doctor/appointments" className={linkClass("/doctor/appointments")} onClick={() => setMenuOpen(false)}>Appointments</Link>
                </>
              ) : (
                <>
                  <Link to="/dashboard" className={linkClass("/dashboard")} onClick={() => setMenuOpen(false)}>Dashboard</Link>
                  <Link to="/mood" className={linkClass("/mood")} onClick={() => setMenuOpen(false)}>Mood</Link>
                  <Link to="/journal" className={linkClass("/journal")} onClick={() => setMenuOpen(false)}>Journal</Link>
                  <Link to="/booking" className={linkClass("/booking")} onClick={() => setMenuOpen(false)}>Booking</Link>
                  <Link to="/exercises" className={linkClass("/exercises")} onClick={() => setMenuOpen(false)}>Exercises</Link>
                  <Link to="/resources" className={linkClass("/resources")} onClick={() => setMenuOpen(false)}>Resources</Link>
                </>
              )}
            </div>
          </>
        )}
      </div>
      <div className="nav-right">
        {user && (
          <>
            {!isDoctor && (
              <Link to="/chat" className={linkClass("/chat")}>Chat</Link>
            )}
            <Link to="/profile" className={linkClass("/profile")}>Profile</Link>
            {isDoctor && <span className="role-badge">Doctor</span>}
            <button onClick={logout} className="btn-ghost">Sign out</button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
