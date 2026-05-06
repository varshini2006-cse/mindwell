import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function DoctorDashboard() {
  const [bookings, setBookings] = useState([]);
  const session = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    setBookings(all);
  }, []);

  const today = new Date().toISOString().split("T")[0];

  const todayBookings = bookings.filter((b) => b.date === today && b.status !== "cancelled");
  const pendingCount = bookings.filter((b) => b.status === "pending").length;
  const confirmedCount = bookings.filter((b) => b.status === "confirmed").length;
  const completedCount = bookings.filter((b) => b.status === "completed").length;
  const totalActive = bookings.filter((b) => b.status !== "cancelled").length;

  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 17) greeting = "Good afternoon";

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>{greeting}, {session.name || "Doctor"}</h1>
        <p>Here is your practice overview for today.</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{totalActive}</div>
          <div className="stat-label">Total Appointments</div>
        </div>
        <div className="stat-card stat-card-warning">
          <div className="stat-value">{pendingCount}</div>
          <div className="stat-label">Pending Review</div>
        </div>
        <div className="stat-card stat-card-blue">
          <div className="stat-value">{confirmedCount}</div>
          <div className="stat-label">Confirmed</div>
        </div>
        <div className="stat-card stat-card-success">
          <div className="stat-value">{completedCount}</div>
          <div className="stat-label">Completed</div>
        </div>
      </div>

      <div className="doctor-section">
        <div className="section-header">
          <h3>Today's Schedule</h3>
          <span className="text-muted text-sm">{today}</span>
        </div>

        {todayBookings.length === 0 ? (
          <div className="empty-state">
            <p>No appointments scheduled for today.</p>
          </div>
        ) : (
          <div className="appointment-list">
            {todayBookings
              .sort((a, b) => a.time.localeCompare(b.time))
              .map((b) => (
                <div key={b.id} className="appointment-row">
                  <div className="appointment-time">{b.time}</div>
                  <div className="appointment-details">
                    <div className="appointment-patient">{b.patientName || "Patient"}</div>
                    <div className="text-muted text-xs">{b.patientEmail}</div>
                    {b.reason && <div className="text-muted text-xs" style={{ marginTop: 2 }}>{b.reason}</div>}
                  </div>
                  <span className={`badge badge-${b.status === "confirmed" ? "green" : b.status === "completed" ? "blue" : "amber"}`}>
                    {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                  </span>
                </div>
              ))}
          </div>
        )}
      </div>

      <div className="doctor-section">
        <div className="section-header">
          <h3>Upcoming Appointments</h3>
          <Link to="/doctor/appointments" className="section-link">View all</Link>
        </div>

        {bookings.filter((b) => b.date >= today && b.status !== "cancelled").length === 0 ? (
          <div className="empty-state">
            <p>No upcoming appointments.</p>
          </div>
        ) : (
          <div className="appointment-list">
            {bookings
              .filter((b) => b.date >= today && b.status !== "cancelled")
              .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time))
              .slice(0, 5)
              .map((b) => (
                <div key={b.id} className="appointment-row">
                  <div className="appointment-time">
                    <div>{b.date}</div>
                    <div className="text-muted text-xs">{b.time}</div>
                  </div>
                  <div className="appointment-details">
                    <div className="appointment-patient">{b.patientName || "Patient"}</div>
                    <div className="text-muted text-xs">{b.patientEmail}</div>
                    {b.reason && <div className="text-muted text-xs" style={{ marginTop: 2 }}>{b.reason}</div>}
                  </div>
                  <div className="appointment-counselor text-muted text-xs">{b.counselor}</div>
                  <span className={`badge badge-${b.status === "confirmed" ? "green" : b.status === "completed" ? "blue" : "amber"}`}>
                    {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                  </span>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default DoctorDashboard;
