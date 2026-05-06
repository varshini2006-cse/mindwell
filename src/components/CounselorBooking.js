import { useState, useEffect } from "react";

const counselors = [
  { name: "Dr. Meera Sharma", specialty: "Anxiety & Stress Management" },
  { name: "Dr. Raj Patel", specialty: "Depression & CBT" },
  { name: "Dr. Ananya Kumar", specialty: "Relationships & Grief" },
];

const STATUS_LABELS = {
  pending: "Pending",
  confirmed: "Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

function CounselorBooking() {
  const [selected, setSelected] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [bookings, setBookings] = useState([]);
  const [feedback, setFeedback] = useState({ text: "", type: "" });

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    const session = JSON.parse(localStorage.getItem("user") || "{}");
    const mine = all.filter((b) => b.patientEmail === session.email);
    setBookings(mine);
  }, []);

  const syncToStorage = (myBookings) => {
    const all = JSON.parse(localStorage.getItem("bookings") || "[]");
    const session = JSON.parse(localStorage.getItem("user") || "{}");
    const others = all.filter((b) => b.patientEmail !== session.email);
    localStorage.setItem("bookings", JSON.stringify([...others, ...myBookings]));
  };

  const book = () => {
    if (!selected || !date || !time) {
      setFeedback({ text: "Please complete all fields", type: "error" });
      setTimeout(() => setFeedback({ text: "", type: "" }), 3000);
      return;
    }
    const session = JSON.parse(localStorage.getItem("user") || "{}");
    const appointment = {
      id: Date.now(),
      counselor: selected,
      date,
      time,
      reason: reason.trim(),
      status: "pending",
      patientEmail: session.email,
      patientName: session.name || session.email.split("@")[0],
      createdAt: new Date().toISOString(),
    };
    const updated = [...bookings, appointment];
    setBookings(updated);
    syncToStorage(updated);
    setDate("");
    setTime("");
    setSelected("");
    setReason("");
    setFeedback({ text: "Appointment request submitted", type: "success" });
    setTimeout(() => setFeedback({ text: "", type: "" }), 3000);
  };

  const cancel = (id) => {
    const updated = bookings.map((b) =>
      b.id === id ? { ...b, status: "cancelled" } : b
    );
    setBookings(updated);
    syncToStorage(updated);
  };

  const activeBookings = bookings.filter((b) => b.status !== "cancelled");
  const cancelledBookings = bookings.filter((b) => b.status === "cancelled");

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-icon blue">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" strokeLinecap="round" strokeLinejoin="round"/><line x1="16" y1="2" x2="16" y2="6" strokeLinecap="round"/><line x1="8" y1="2" x2="8" y2="6" strokeLinecap="round"/><line x1="3" y1="10" x2="21" y2="10" strokeLinecap="round"/></svg>
        </div>
        <div>
          <div className="card-title">Counselor Booking</div>
          <div className="card-desc">Schedule a session with a professional</div>
        </div>
      </div>

      <div className="booking-form">
        <select value={selected} onChange={(e) => setSelected(e.target.value)}>
          <option value="">Select a counselor</option>
          {counselors.map((c) => (
            <option key={c.name} value={c.name}>{c.name} - {c.specialty}</option>
          ))}
        </select>

        <div className="booking-row">
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split("T")[0]}
          />
          <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="">Select time</option>
            {["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <input
          type="text"
          placeholder="Reason for visit (optional)"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />

        <button onClick={book} className="btn-block">Request appointment</button>

        {feedback.text && (
          <span className={`inline-feedback ${feedback.type}`}>{feedback.text}</span>
        )}
      </div>

      <details style={{ marginTop: 14 }} open={activeBookings.length > 0}>
        <summary style={{ cursor: "pointer", fontSize: "0.8125rem", fontWeight: 600, color: "var(--text-secondary)", padding: "6px 0" }}>
          Active appointments ({activeBookings.length})
        </summary>
        <ul className="booking-list">
          {activeBookings.length === 0 && (
            <li className="booking-item" style={{ justifyContent: "center", color: "var(--text-muted)", fontSize: "0.8125rem" }}>
              No active appointments
            </li>
          )}
          {activeBookings.slice().reverse().map((b) => (
            <li key={b.id} className="booking-item">
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{b.counselor}</div>
                <div className="text-muted text-xs">{b.date} at {b.time}</div>
                {b.reason && <div className="text-muted text-xs" style={{ marginTop: 2 }}>{b.reason}</div>}
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span className={`badge badge-${b.status === "confirmed" ? "green" : b.status === "completed" ? "blue" : "amber"}`}>
                  {STATUS_LABELS[b.status]}
                </span>
                {b.status === "pending" && (
                  <button className="btn-danger btn-sm" onClick={() => cancel(b.id)}>Cancel</button>
                )}
              </div>
            </li>
          ))}
        </ul>
      </details>

      {cancelledBookings.length > 0 && (
        <details style={{ marginTop: 8 }}>
          <summary style={{ cursor: "pointer", fontSize: "0.8125rem", fontWeight: 600, color: "var(--text-muted)", padding: "6px 0" }}>
            Cancelled ({cancelledBookings.length})
          </summary>
          <ul className="booking-list">
            {cancelledBookings.slice().reverse().map((b) => (
              <li key={b.id} className="booking-item" style={{ opacity: 0.6 }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{b.counselor}</div>
                  <div className="text-muted text-xs">{b.date} at {b.time}</div>
                </div>
                <span className="badge badge-red">Cancelled</span>
              </li>
            ))}
          </ul>
        </details>
      )}
    </div>
  );
}

export default CounselorBooking;
