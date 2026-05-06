import { useState, useEffect } from "react";

function Journal() {
  const [text, setText] = useState("");
  const [entries, setEntries] = useState([]);
  const [anonymous, setAnonymous] = useState(true);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("journal")) || [];
    setEntries(stored);
  }, []);

  const saveEntry = () => {
    if (!text.trim()) return;
    const entry = { text, date: new Date().toLocaleString(), anonymous };
    const updated = [...entries, entry];
    setEntries(updated);
    localStorage.setItem("journal", JSON.stringify(updated));
    setText("");
    setFeedback("Entry saved");
    setTimeout(() => setFeedback(""), 2000);
  };

  const deleteEntry = (index) => {
    const updated = entries.filter((_, i) => i !== index);
    setEntries(updated);
    localStorage.setItem("journal", JSON.stringify(updated));
  };

  const exportEntries = () => {
    if (entries.length === 0) return;
    const blob = new Blob([JSON.stringify(entries, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "journal-export.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-icon amber">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 20h9" strokeLinecap="round" strokeLinejoin="round"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div>
          <div className="card-title">Journal</div>
          <div className="card-desc">Write freely about your thoughts</div>
        </div>
      </div>

      <div className="journal-controls">
        <label>
          <input
            type="checkbox"
            checked={anonymous}
            onChange={(e) => setAnonymous(e.target.checked)}
          />
          Anonymous entry
        </label>
        <button
          onClick={exportEntries}
          className="btn-outline btn-sm"
          style={{ marginLeft: "auto" }}
          disabled={entries.length === 0}
        >
          Export
        </button>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="What's on your mind today?"
      />

      <div className="journal-footer">
        <span className="text-muted text-xs">{text.length} characters</span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {feedback && <span className="inline-feedback success">{feedback}</span>}
          <button onClick={saveEntry} disabled={!text.trim()}>Save</button>
        </div>
      </div>

      <details className="journal-entries">
        <summary>Entries ({entries.length})</summary>
        {entries.length === 0 && (
          <p className="text-muted" style={{ textAlign: "center", padding: 14, fontSize: "0.8125rem" }}>
            No entries yet. Start writing above.
          </p>
        )}
        {entries.slice().reverse().map((entry, index) => (
          <div key={index} className="journal-entry">
            <div className="journal-entry-header">
              <span className="badge badge-green">{entry.anonymous ? "Anonymous" : "You"}</span>
              <span className="text-muted text-xs">{entry.date}</span>
            </div>
            <div className="journal-entry-text">{entry.text}</div>
            <div style={{ marginTop: 8 }}>
              <button className="btn-danger btn-sm" onClick={() => deleteEntry(entries.length - 1 - index)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </details>
    </div>
  );
}

export default Journal;
