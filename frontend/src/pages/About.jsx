import "./About.css";

function About() {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <span className="about-eyebrow">OUR VISION</span>
        <h1>Democratizing Stock Intelligence</h1>
        <p>
          APEX AI empowers individual investors with the same deep analytical tools, news compiling systems, and AI reasoning pipelines utilized by institutional trading desks.
        </p>
      </section>

      {/* Mission */}
      <section className="mission-section">
        <div className="mission-text">
          <div className="mission-glow"></div>
          <h2>🎯 Our Mission</h2>
          <p>
            Traditional equity research is fragmented. Individual traders are forced to spend hours traversing news boards, looking up corporate snapshots, and reading bloated financial statements.
          </p>
          <p>
            We simplify this workflow. APEX AI pulls live price spreads, fetches 7-day news cycles, and passes the context to Gemini AI models to generate an institutional-grade investment summary in 3 seconds.
          </p>
        </div>
      </section>

      {/* Why Choose */}
      <section className="why-section">
        <h2>Built on Three Core Pillars</h2>
        <div className="why-grid">
          <div className="why-card">
            <div className="why-card-icon-wrap primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
            </div>
            <h3>Real-Time Spreads</h3>
            <p>
              Direct endpoints to Finnhub APIs feed live quotations, daily bounds, and listing metadata immediately into your workspace.
            </p>
          </div>

          <div className="why-card">
            <div className="why-card-icon-wrap secondary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1z"></path>
                <path d="M12 7.5h3"></path>
                <path d="M12 11.5h3"></path>
              </svg>
            </div>
            <h3>News Aggregations</h3>
            <p>
              We pull news headlines, publisher credits, timestamps, and full URLs to evaluate underlying market sentiment.
            </p>
          </div>

          <div className="why-card">
            <div className="why-card-icon-wrap accent">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <h3>AI SWOT Analytics</h3>
            <p>
              Advanced LLM inference filters qualitative noise to generate structured summaries, SWOT indicators, and decision weights.
            </p>
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section className="workflow-section">
        <h2>The Research Pipeline</h2>
        <div className="workflow">
          <div className="step-card">
            <div className="step-num">01</div>
            <h3>Submit Ticker</h3>
            <p>Enter any global ticker or corporate title in the search field.</p>
          </div>

          <div className="timeline-connector">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="connector-arrow">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>

          <div className="step-card">
            <div className="step-num">02</div>
            <h3>Gather Context</h3>
            <p>APEX AI fetches live quotes and 7-day headlines in parallel.</p>
          </div>

          <div className="timeline-connector">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="connector-arrow">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>

          <div className="step-card">
            <div className="step-num">03</div>
            <h3>Model Inference</h3>
            <p>Gemini LLM parses raw data to render a custom investment report.</p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="tech-section">
        <h2>Technology Stack</h2>
        <div className="tech-grid">
          <div className="tech-card">
            <span className="tech-logo">⚛</span>
            <span>React 19</span>
          </div>
          <div className="tech-card">
            <span className="tech-logo">🟢</span>
            <span>Node.js</span>
          </div>
          <div className="tech-card">
            <span className="tech-logo">🧠</span>
            <span>Gemini Pro</span>
          </div>
          <div className="tech-card">
            <span className="tech-logo">🦜</span>
            <span>LangChain</span>
          </div>
          <div className="tech-card">
            <span className="tech-logo">📊</span>
            <span>Finnhub API</span>
          </div>
          <div className="tech-card">
            <span className="tech-logo">⚡</span>
            <span>Vite</span>
          </div>
        </div>
      </section>

      {/* Future */}
      <section className="future-section">
        <h2>🚀 Looking Ahead</h2>
        <p>
          We are actively developing portfolio sync utilities, candle charting layers, and autonomous portfolio rebalancing models to establish APEX AI as a full-service personal wealth dashboard.
        </p>
      </section>
    </div>
  );
}

export default About;