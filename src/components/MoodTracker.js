import { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import { Chart, CategoryScale, LinearScale, BarElement, Tooltip } from "chart.js";

Chart.register(CategoryScale, LinearScale, BarElement, Tooltip);

const MOODS = ["Happy", "Calm", "Anxious", "Sad"];

function MoodTracker() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [history, setHistory] = useState([]);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("moods")) || [];
    setHistory(data);
  }, []);

  const saveMood = () => {
    if (!mood) return;
    const newEntry = { mood, note, date: new Date().toLocaleString() };
    const updated = [...history, newEntry];
    setHistory(updated);
    localStorage.setItem("moods", JSON.stringify(updated));
    setMood("");
    setNote("");
    setFeedback("Mood saved");
    setTimeout(() => setFeedback(""), 2000);
  };

  const moodCounts = {
    Happy: history.filter((m) => m.mood === "Happy").length,
    Calm: history.filter((m) => m.mood === "Calm").length,
    Anxious: history.filter((m) => m.mood === "Anxious").length,
    Sad: history.filter((m) => m.mood === "Sad").length,
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-icon teal">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z" strokeLinecap="round" strokeLinejoin="round"/><path d="M8 14s1.5 2 4 2 4-2 4-2" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div>
          <div className="card-title">Mood Tracker</div>
          <div className="card-desc">How are you feeling right now?</div>
        </div>
      </div>

      <div className="mood-buttons">
        {MOODS.map((m) => (
          <button
            key={m}
            className={`mood-btn${mood === m ? " active" : ""}`}
            onClick={() => setMood(m)}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="mood-input-row">
        <input
          placeholder="Custom mood..."
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        />
        <input
          placeholder="Optional note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <button onClick={saveMood} disabled={!mood} className="btn-block">Save</button>
        {feedback && <span className="inline-feedback success">{feedback}</span>}
      </div>

      <div className="mood-chart">
        <Bar
          data={{
            labels: Object.keys(moodCounts),
            datasets: [{
              label: "Entries",
              backgroundColor: ["#34d399", "#60a5fa", "#fbbf24", "#f87171"],
              borderRadius: 4,
              data: Object.values(moodCounts),
            }],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: { tooltip: { enabled: true }, legend: { display: false } },
            scales: {
              x: { grid: { display: false }, ticks: { font: { size: 11 } } },
              y: { beginAtZero: true, ticks: { stepSize: 1, font: { size: 11 } }, grid: { color: "rgba(0,0,0,0.04)" } },
            },
          }}
        />
      </div>

      <details className="mood-history">
        <summary>History ({history.length})</summary>
        <ul className="mood-history-list">
          {history.length === 0 && (
            <li className="mood-history-item text-muted" style={{ textAlign: "center" }}>
              No entries yet
            </li>
          )}
          {history.slice().reverse().map((h, i) => (
            <li key={i} className="mood-history-item">
              <strong>{h.mood}</strong>
              <span style={{ float: "right", fontSize: "0.75rem", color: "var(--text-muted)" }}>{h.date}</span>
              {h.note && <div style={{ marginTop: 4, fontSize: "0.8rem", color: "var(--text-secondary)" }}>{h.note}</div>}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

export default MoodTracker;
