import { useState } from "react";

function SelfAssessment() {
  const questions = [
    "Little interest or pleasure in doing things?",
    "Feeling down, depressed, or hopeless?",
    "Trouble falling or staying asleep, or sleeping too much?",
  ];

  const [scores, setScores] = useState(Array(questions.length).fill(0));
  const [result, setResult] = useState(null);

  const calculate = () => {
    const total = scores.reduce((a, b) => a + b, 0);
    if (total <= 3)
      setResult({ label: "Minimal symptoms", level: "minimal", detail: "Your responses suggest minimal symptoms. Continue your current self-care practices." });
    else if (total <= 6)
      setResult({ label: "Mild symptoms", level: "mild", detail: "You may be experiencing mild symptoms. Consider journaling, guided exercises, or speaking with someone you trust." });
    else
      setResult({ label: "Consider professional support", level: "severe", detail: "Your responses suggest you may benefit from professional support. We recommend booking a session with a counselor." });
  };

  return (
    <div className="card">
      <div className="card-header">
        <div className="card-icon purple">
          <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </div>
        <div>
          <div className="card-title">Self Assessment</div>
          <div className="card-desc">Quick mental health check-in (PHQ-style screening)</div>
        </div>
      </div>

      {questions.map((q, index) => (
        <div key={index} className="assessment-question">
          <p>{index + 1}. {q}</p>
          <select
            value={scores[index]}
            onChange={(e) => {
              const newScores = [...scores];
              newScores[index] = parseInt(e.target.value);
              setScores(newScores);
            }}
          >
            <option value="0">Not at all</option>
            <option value="1">Several days</option>
            <option value="2">More than half the days</option>
            <option value="3">Nearly every day</option>
          </select>
        </div>
      ))}

      <button onClick={calculate} className="btn-block" style={{ marginTop: 8 }}>
        Submit assessment
      </button>

      {result && (
        <div className={`assessment-result ${result.level}`}>
          <strong>{result.label}</strong>
          <p>{result.detail}</p>
        </div>
      )}
    </div>
  );
}

export default SelfAssessment;
