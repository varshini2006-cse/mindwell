import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import './App.css';
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import MoodPage from "./pages/MoodPage";
import JournalPage from "./pages/JournalPage";
import BookingPage from "./pages/BookingPage";
import ChatPage from "./pages/Chat";
import Resources from "./pages/Resources";
import Exercises from "./pages/Exercises";
import Profile from "./pages/Profile";
import DoctorDashboard from "./pages/DoctorDashboard";
import DoctorAppointments from "./pages/DoctorAppointments";
import { useState, useEffect } from "react";

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const isDoctor = user && user.role === "doctor";
  const isPatient = user && user.role === "user";

  const defaultRedirect = isDoctor ? "/doctor" : isPatient ? "/dashboard" : "/";

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <Routes>
        {/* Public */}
        <Route path="/" element={
          user ? <Navigate to={defaultRedirect} /> : <Login setUser={setUser} />
        } />

        {/* Patient routes */}
        <Route path="/dashboard" element={isPatient ? <Dashboard /> : <Navigate to="/" />} />
        <Route path="/mood" element={isPatient ? <MoodPage /> : <Navigate to="/" />} />
        <Route path="/journal" element={isPatient ? <JournalPage /> : <Navigate to="/" />} />
        <Route path="/booking" element={isPatient ? <BookingPage /> : <Navigate to="/" />} />
        <Route path="/chat" element={isPatient ? <ChatPage /> : <Navigate to="/" />} />
        <Route path="/resources" element={isPatient ? <Resources /> : <Navigate to="/" />} />
        <Route path="/exercises" element={isPatient ? <Exercises /> : <Navigate to="/" />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/" />} />

        {/* Doctor routes */}
        <Route path="/doctor" element={isDoctor ? <DoctorDashboard /> : <Navigate to="/" />} />
        <Route path="/doctor/appointments" element={isDoctor ? <DoctorAppointments /> : <Navigate to="/" />} />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
