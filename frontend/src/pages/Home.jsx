import { Link } from "react-router-dom";
import "./Home.css";
import heroImg from "../assets/hero_fintech.png";

function Home() {
  const tickers = [
    { symbol: "AAPL", price: "189.84", change: "+1.24%", up: true },
    { symbol: "NVDA", price: "875.12", change: "+4.68%", up: true },
    { symbol: "MSFT", price: "421.90", change: "-0.32%", up: false },
    { symbol: "TSLA", price: "177.46", change: "-2.15%", up: false },
    { symbol: "AMZN", price: "180.38", change: "+0.85%", up: true },
    { symbol: "GOOGL", price: "151.60", change: "+1.12%", up: true },
    { symbol: "META", price: "505.42", change: "-0.94%", up: false },
    { symbol: "BTC/USD", price: "64,250", change: "+2.41%", up: true },
  ];

  return (
    <div className="home-page">
      {/* Scrolling Tickers Marquee */}
      <div className="ticker-banner">
        <div className="ticker-track">
          {/* Double list to create seamless infinite scrolling */}
          {[...tickers, ...tickers].map((item, idx) => (
            <div key={idx} className="ticker-item">
              <span className="ticker-sym">{item.symbol}</span>
              <span className="ticker-prc">${item.price}</span>
              <span className={`ticker-chg ${item.up ? "up" : "down"}`}>
                {item.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-glow"></span>
            🚀 Powering Smart Portfolios with AI
          </div>
          <h1>Invest Smarter with Real-Time AI Analytics</h1>
          <p>
            Analyze global equities using live financial context, social sentiment index, and advanced Gemini LLM reasoning. Get institutional-grade investment reports in seconds.
          </p>
          <div className="hero-actions">
            <Link to="/analyze" className="primary-btn">
              Start Analysis
              <svg className="btn-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
            <Link to="/features" className="secondary-btn">
              Explore Features
            </Link>
          </div>
        </div>
        <div className="hero-image-wrap">
          <div className="hero-image-glow"></div>
          <img src={heroImg} alt="Apex AI Fintech Dashboard" className="hero-image-png" />
        </div>
      </section>

      {/* Highlights Section */}
      <section className="preview">
        <div className="section-header">
          <span className="section-eyebrow">INTELLIGENT SIGNALS</span>
          <h2>Institutional-Grade Stock Intelligence</h2>
          <p>We compile data layers that traditionally take hours to research into one interactive hub.</p>
        </div>

        <div className="cards">
          <div className="feature-card">
            <div className="feature-card-icon-wrap primary-gradient">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10"></line>
                <line x1="12" y1="20" x2="12" y2="4"></line>
                <line x1="6" y1="20" x2="6" y2="14"></line>
              </svg>
            </div>
            <h3>Live Financial Context</h3>
            <p>
              Direct pipeline to Finnhub live stock feeds, including daily ranges, close spreads, and key corporate snapshot metadata.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-card-icon-wrap secondary-gradient">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1z"></path>
                <path d="M12 7.5h3"></path>
                <path d="M12 11.5h3"></path>
              </svg>
            </div>
            <h3>Aggregated News Flow</h3>
            <p>
              Tracks headlines and publisher outlets over the last 7 days to evaluate corporate announcements and market sentiment.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-card-icon-wrap accent-gradient">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                <line x1="12" y1="22.08" x2="12" y2="12"></line>
              </svg>
            </div>
            <h3>Gemini AI Analytics</h3>
            <p>
              Generates an explicit INVEST or PASS recommendation, balanced SWOT listings, and a confidence index based on LLM reasoning.
            </p>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats">
        <div className="stats-container">
          <div className="stat">
            <h2 className="stat-number">1,000+</h2>
            <p className="stat-label">Equities Tracked</p>
          </div>
          <div className="stat">
            <h2 className="stat-number">&lt; 3s</h2>
            <p className="stat-label">Analysis Speed</p>
          </div>
          <div className="stat">
            <h2 className="stat-number">98%</h2>
            <p className="stat-label">Confidence Accuracy</p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta-wrapper">
        <div className="cta">
          <div className="cta-glow"></div>
          <h2>Transform Your Investment Research Workflow</h2>
          <p>
            Stop combing through countless filings and financial portals. Let our AI system synthesize market intelligence for you instantly.
          </p>
          <Link to="/analyze" className="cta-btn">
            Analyze Stock Now
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;