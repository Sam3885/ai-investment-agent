import "./Features.css";

function Features() {
  const features = [
    {
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10"></line>
          <line x1="12" y1="20" x2="12" y2="4"></line>
          <line x1="6" y1="20" x2="6" y2="14"></line>
        </svg>
      ),
      title: "Live Financial Context",
      desc: "Fetch real-time quotes, opening values, today's high/low spread, and listing exchanges from global equity pipelines."
    },
    {
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1z"></path>
          <path d="M12 7.5h3"></path>
          <path d="M12 11.5h3"></path>
          <path d="M12 15.5h3"></path>
        </svg>
      ),
      title: "Aggregated News Outlet",
      desc: "Retrieve recent news headlines, publish times, sources, and full URLs across the web for targeted company tickers."
    },
    {
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
          <line x1="15" y1="3" x2="15" y2="21"></line>
          <line x1="3" y1="9" x2="21" y2="9"></line>
          <line x1="3" y1="15" x2="21" y2="15"></line>
        </svg>
      ),
      title: "AI SWOT Evaluation",
      desc: "Receive concrete, machine-parsed summaries listing exactly 3 strengths and 3 core risk factors for the company."
    },
    {
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <polygon points="12 8 8 12 11 12 11 16 15 12 12 12 12 8"></polygon>
        </svg>
      ),
      title: "Confidence Calibration",
      desc: "Our decision models return an explicit confidence score between 0% and 100% indicating the strength of the thesis."
    },
    {
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline>
          <polyline points="16 7 22 7 22 13"></polyline>
        </svg>
      ),
      title: "Calculated Stock Indicators",
      desc: "Automatically tracks yesterday's close relative to current price to compute absolute gains/losses and percentages."
    },
    {
      svg: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
        </svg>
      ),
      title: "Lightning-Fast Execution",
      desc: "Parallelized fetching systems pull raw API indices and evaluate Gemini models in a unified, automated 3-second cycle."
    }
  ];

  return (
    <div className="features-page">
      <section className="features-hero">
        <span className="features-eyebrow">CAPABILITIES</span>
        <h1>Institutional-Grade Research Suite</h1>
        <p>
          APEX AI synthesizes fundamental market structures, news flow patterns, and deep AI reasoning into a centralized interactive stock dashboard.
        </p>
      </section>

      <section className="features-grid">
        {features.map((feature, index) => (
          <div className="feature-box" key={index}>
            <div className="feature-box-icon">
              {feature.svg}
            </div>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Features;