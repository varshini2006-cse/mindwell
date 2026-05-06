import MoodTracker from "../components/MoodTracker";
import Journal from "../components/Journal";
import SelfAssessment from "../components/SelfAssessment";
import CounselorBooking from "../components/CounselorBooking";
import Chatbot from "../components/Chatbot";

function Dashboard() {
  const displayName = localStorage.getItem("displayName") || "";
  const session = JSON.parse(localStorage.getItem("user") || "{}");
  const name = displayName || session.name || session.email?.split("@")[0] || "there";

  const hour = new Date().getHours();
  let greeting = "Good evening";
  if (hour < 12) greeting = "Good morning";
  else if (hour < 17) greeting = "Good afternoon";

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>{greeting}, {name}</h1>
        <p>Take a moment to check in with yourself today.</p>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="full-width">
            <SelfAssessment />
          </div>
          <MoodTracker />
          <Journal />
          <div className="full-width">
            <CounselorBooking />
          </div>
        </div>

        <div className="dashboard-sidebar">
          <Chatbot compact />
          <div className="card tips-card">
            <h4>Daily Reminders</h4>
            <ul>
              <li>Practice deep breathing for 3 minutes</li>
              <li>Write one positive observation about today</li>
              <li>Reach out to someone you trust if things feel heavy</li>
              <li>Take a short walk or stretch between tasks</li>
              <li>Stay hydrated and take screen breaks</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
