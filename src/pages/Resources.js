function Resources() {
  return (
    <div className="content-page">
      <h2>Resources and Support</h2>
      <p className="page-subtitle">If you or someone you know needs help, these resources are available.</p>

      <section className="content-section" style={{ borderLeft: "3px solid var(--danger)" }}>
        <h3>Emergency and Crisis</h3>
        <p>If you are in immediate danger or at risk of harming yourself, contact emergency services immediately.</p>
        <ul>
          <li><strong>National Suicide Prevention Lifeline (US):</strong> 988</li>
          <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
          <li><strong>AASRA (India):</strong> 91-22-27546669</li>
          <li><strong>Vandrevala Foundation (India):</strong> 1860-2662-345</li>
          <li><strong>International Association for Suicide Prevention:</strong> <a href="https://www.iasp.info/resources/Crisis_Centres/" target="_blank" rel="noreferrer">Find your local centre</a></li>
        </ul>
      </section>

      <section className="content-section">
        <h3>Professional Organisations</h3>
        <ul>
          <li><a href="https://www.who.int/health-topics/mental-health" target="_blank" rel="noreferrer">World Health Organization — Mental Health</a></li>
          <li><a href="https://www.mhanational.org" target="_blank" rel="noreferrer">Mental Health America</a></li>
          <li><a href="https://www.apa.org" target="_blank" rel="noreferrer">American Psychological Association</a></li>
          <li><a href="https://www.nimhans.ac.in" target="_blank" rel="noreferrer">NIMHANS (India)</a></li>
        </ul>
      </section>

      <section className="content-section">
        <h3>Self-Help Tools</h3>
        <p>Evidence-based digital tools that complement professional treatment:</p>
        <ul>
          <li><strong>CBT-based apps:</strong> Thought record and cognitive restructuring tools</li>
          <li><strong>Mindfulness:</strong> Headspace, Calm, Insight Timer</li>
          <li><strong>Mood tracking:</strong> Daylio, Moodfit</li>
          <li><strong>Online therapy:</strong> BetterHelp, Talkspace</li>
        </ul>
      </section>

      <section className="content-section">
        <h3>Recommended Reading</h3>
        <ul>
          <li><strong>Feeling Good</strong> by David D. Burns — CBT foundations</li>
          <li><strong>The Mindful Way Through Depression</strong> by Williams et al.</li>
          <li><strong>Lost Connections</strong> by Johann Hari</li>
          <li><strong>The Body Keeps the Score</strong> by Bessel van der Kolk</li>
        </ul>
      </section>
    </div>
  );
}

export default Resources;
