import { useState, useEffect } from "react";

const STATUS_OPTIONS = ["pending", "confirmed", "completed", "cancelled"];
const STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

function DoctorAppointments() {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadBookings();
  }, []);

  const loadBookings = () => {
    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    setBookings(all);
  };

  const updateStatus = (id, newStatus) => {
    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    const updated = all.map((b) => (b.id === id ? { ...b, status: newStatus } : b));
    localStorage.setItem("bookings", JSON.stringify(updated));
    setBookings(updated);
  };

  const filtered = bookings
    .filter((b) => filter === "all" || b.status === filter)
    .filter((b) => {
      if (!searchTerm.trim()) return true;
      const term = searchTerm.toLowerCase();
      return (
        (b.patientName || "").toLowerCase().includes(term) ||
        (b.patientEmail || "").toLowerCase().includes(term) ||
        (b.counselor || "").toLowerCase().includes(term) ||
        (b.reason || "").toLowerCase().includes(term)
      );
    })
    .sort((a, b) => {
      const dateComp = b.date.localeCompare(a.date);
      if (dateComp !== 0) return dateComp;
      return b.time.localeCompare(a.time);
    });

  const counts = {
    all: bookings.length,
    pending: bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Appointments</h1>
        <p>Manage and track all patient appointments.</p>
      </div>

      <div className="filter-bar">
        <div className="filter-tabs">
          {["all", ...STATUS_OPTIONS].map((s) => (
            <button
              key={s}
              className={`filter-tab${filter === s ? " active" : ""}`}
              onClick={() => setFilter(s)}
            >
              {s === "all" ? "All" : STATUS_LABELS[s]}
              <span className="filter-count">{counts[s]}</span>
            </button>
          ))}
        </div>
        <input
          type="text"
          placeholder="Search by patient, counselor, or reason..."
          className="filter-search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <p>No appointments match the current filter.</p>
        </div>
      ) : (
        <div className="appointments-table-wrapper">
          <table className="appointments-table">
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>Patient</th>
                <th>Counselor</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((b) => (
                <tr key={b.id} className={b.status === "cancelled" ? "row-muted" : ""}>
                  <td>
                    <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{b.date}</div>
                    <div className="text-muted text-xs">{b.time}</div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 500, fontSize: "0.85rem" }}>{b.patientName || "—"}</div>
                    <div className="text-muted text-xs">{b.patientEmail || "—"}</div>
                  </td>
                  <td className="text-sm">{b.counselor}</td>
                  <td className="text-sm text-muted">{b.reason || "—"}</td>
                  <td>
                    <span className={`badge badge-${
                      b.status === "confirmed" ? "green" :
                      b.status === "completed" ? "blue" :
                      b.status === "cancelled" ? "red" : "amber"
                    }`}>
                      {STATUS_LABELS[b.status]}
                    </span>
                  </td>
                  <td>
                    {b.status === "pending" && (
                      <div className="action-buttons">
                        <button className="btn-sm btn-success" onClick={() => updateStatus(b.id, "confirmed")}>
                          Confirm
                        </button>
                        <button className="btn-sm btn-danger" onClick={() => updateStatus(b.id, "cancelled")}>
                          Decline
                        </button>
                      </div>
                    )}
                    {b.status === "confirmed" && (
                      <div className="action-buttons">
                        <button className="btn-sm" onClick={() => updateStatus(b.id, "completed")}>
                          Mark Complete
                        </button>
                        <button className="btn-sm btn-danger" onClick={() => updateStatus(b.id, "cancelled")}>
                          Cancel
                        </button>
                      </div>
                    )}
                    {b.status === "completed" && (
                      <span className="text-muted text-xs">Done</span>
                    )}
                    {b.status === "cancelled" && (
                      <span className="text-muted text-xs">Closed</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default DoctorAppointments;
