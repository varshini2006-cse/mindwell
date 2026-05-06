import { useState, useEffect, useRef } from "react";

function Breathing() {
  const [phase, setPhase] = useState("ready");
  const [count, setCount] = useState(0);
  const [phaseLabel, setPhaseLabel] = useState("Ready");
  const timerRef = useRef(null);

  useEffect(() => {
    if (phase === "running") {
      timerRef.current = setInterval(() => setCount((c) => c + 1), 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [phase]);

  useEffect(() => {
    if (phase !== "running") return;
    const cycle = count % 14;
    if (cycle < 4) setPhaseLabel("Inhale");
    else if (cycle < 8) setPhaseLabel("Hold");
    else setPhaseLabel("Exhale");

    if (count >= 42) {
      setPhase("done");
      setPhaseLabel("Complete");
      clearInterval(timerRef.current);
    }
  }, [count, phase]);

  const start = () => {
    setPhase("running");
    setCount(0);
    setPhaseLabel("Inhale");
  };

  const reset = () => {
    setPhase("ready");
    setCount(0);
    setPhaseLabel("Ready");
    clearInterval(timerRef.current);
  };

  return (
    <div className="exercise-card">
      <h3>4-4-6 Breathing</h3>
      <p>Inhale for 4 seconds, hold for 4 seconds, exhale for 6 seconds. Repeat 3 cycles to reduce physiological arousal.</p>

      <div className="exercise-phase">{phaseLabel}</div>
      <div className="exercise-timer">{count}s</div>

      <div style={{ display: "flex", gap: 8 }}>
        {phase !== "running" ? (
          <button onClick={start} className="btn-block">
            {phase === "done" ? "Restart" : "Start"}
          </button>
        ) : (
          <button onClick={reset} className="btn-secondary btn-block">Stop</button>
        )}
      </div>
    </div>
  );
}

function Grounding() {
  const steps = [
    { count: 5, sense: "things you can see" },
    { count: 4, sense: "things you can touch" },
    { count: 3, sense: "things you can hear" },
    { count: 2, sense: "things you can smell" },
    { count: 1, sense: "thing you can taste" },
  ];

  return (
    <div className="exercise-card">
      <h3>5-4-3-2-1 Grounding</h3>
      <p>A structured sensory grounding exercise to stabilise attention and reduce acute distress.</p>
      <ol className="exercise-steps">
        {steps.map((s, i) => (
          <li key={i}>Identify <strong>{s.count}</strong> {s.sense}</li>
        ))}
      </ol>
    </div>
  );
}

function PMR() {
  const groups = [
    "Hands and forearms",
    "Biceps and upper arms",
    "Shoulders and neck",
    "Face and jaw",
    "Chest and abdomen",
    "Legs and feet",
  ];

  return (
    <div className="exercise-card">
      <h3>Progressive Muscle Relaxation</h3>
      <p>Tense each muscle group for 5 seconds, release, and observe the contrast. Work through each group below.</p>
      <ol className="exercise-steps">
        {groups.map((g, i) => (
          <li key={i}><strong>{g}</strong> — tense 5s, release, breathe</li>
        ))}
      </ol>
    </div>
  );
}

function Exercises() {
  return (
    <div className="content-page" style={{ maxWidth: 1000 }}>
      <h2>Guided Exercises</h2>
      <p className="page-subtitle">Evidence-based techniques for immediate stress reduction.</p>
      <div className="exercises-grid">
        <Breathing />
        <Grounding />
        <PMR />
      </div>
    </div>
  );
}

export default Exercises;
