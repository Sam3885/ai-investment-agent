import "./Loading.css";

function Loading() {
  return (
    <div className="loading-container">
      <div className="loading-status">
        <div className="pulse-circle">
          <div className="spinner-inner"></div>
        </div>
        <h3>Analyzing Market Signals...</h3>
        <p>Parsing Finnhub financial metrics, compiling recent news, and running Gemini AI risk model.</p>
      </div>

      <div className="skeleton-report">
        <div className="skeleton-hero">
          <div className="skeleton-block title"></div>
          <div className="skeleton-block badge"></div>
        </div>
        <div className="skeleton-grid">
          <div className="skeleton-card"></div>
          <div className="skeleton-card"></div>
          <div className="skeleton-card"></div>
          <div className="skeleton-card"></div>
        </div>
        <div className="skeleton-section">
          <div className="skeleton-block subtitle"></div>
          <div className="skeleton-block paragraph"></div>
          <div className="skeleton-block paragraph short"></div>
        </div>
      </div>
    </div>
  );
}

export default Loading;