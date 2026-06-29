import "./ReportCard.css";

function ReportCard({ report }) {
  if (!report) return null;

  const finance = report.financialData || {};
  const strengths = report.strengths || [];
  const risks = report.risks || [];
  const news = report.news || [];
  
  // Calculate price changes
  const hasPrices = finance.currentPrice !== undefined && finance.previousClose !== undefined;
  const changeValue = hasPrices ? finance.currentPrice - finance.previousClose : 0;
  const pctChange = hasPrices ? (changeValue / finance.previousClose) * 100 : 0;
  const isPositive = changeValue >= 0;

  return (
    <div className="report-container">
      {/* Dashboard Top Header */}
      <section className="report-header-section">
        <div className="company-branding">
          <span className="analysis-indicator">
            <span className="live-dot"></span> AI ANALYSIS COMPLETED
          </span>
          <div className="company-title-row">
            <h2>{finance.company || "Company Report"}</h2>
            <span className="ticker-badge">{finance.symbol || "TICKER"}</span>
          </div>
          <p className="company-meta-subtitle">
            {[finance.industry, finance.exchange].filter(Boolean).join(" • ")}
          </p>
        </div>

        <div className={`decision-card ${report.decision === "INVEST" ? "invest-theme" : "pass-theme"}`}>
          <div className="decision-glow"></div>
          <span className="decision-label">AI RECOMMENDATION</span>
          <span className="decision-value">{report.decision}</span>
        </div>
      </section>

      {/* Stock Price Widgets */}
      <div className="metrics-grid">
        <div className="metric-card highlight">
          <span className="metric-label">CURRENT PRICE</span>
          <div className="price-row">
            <strong className="metric-value">
              {finance.currentPrice !== undefined ? `$${finance.currentPrice.toFixed(2)}` : "—"}
            </strong>
            {hasPrices && (
              <span className={`price-change-pill ${isPositive ? "up" : "down"}`}>
                <svg className="change-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  {isPositive ? (
                    <path d="M12 19V5M5 12l7-7 7 7" strokeLinecap="round" strokeLinejoin="round"/>
                  ) : (
                    <path d="M12 5v14M19 12l-7 7-7-7" strokeLinecap="round" strokeLinejoin="round"/>
                  )}
                </svg>
                {Math.abs(pctChange).toFixed(2)}%
              </span>
            )}
          </div>
          <span className="metric-footer">Real-time quote</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">OPEN</span>
          <strong className="metric-value small">
            {finance.open !== undefined ? `$${finance.open.toFixed(2)}` : "—"}
          </strong>
          <span className="metric-footer">Today's open</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">TODAY'S RANGE</span>
          <strong className="metric-value small">
            {finance.low !== undefined && finance.high !== undefined 
              ? `$${finance.low.toFixed(2)} - $${finance.high.toFixed(2)}` 
              : "—"}
          </strong>
          <span className="metric-footer">Low to High</span>
        </div>

        <div className="metric-card">
          <span className="metric-label">PREVIOUS CLOSE</span>
          <strong className="metric-value small">
            {finance.previousClose !== undefined ? `$${finance.previousClose.toFixed(2)}` : "—"}
          </strong>
          <span className="metric-footer">Yesterday's close</span>
        </div>
      </div>

      {/* Main Analysis Panels */}
      <div className="dashboard-grid">
        <div className="left-panel">
          {/* Executive Summary */}
          <section className="dashboard-section summary-box">
            <h3 className="section-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="title-icon">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="16" y1="13" x2="8" y2="13"></line>
                <line x1="16" y1="17" x2="8" y2="17"></line>
                <polyline points="10 9 9 9 8 9"></polyline>
              </svg>
              Executive Summary
            </h3>
            <p className="summary-text">{report.summary}</p>
          </section>

          {/* Strengths and Risks side-by-side */}
          <div className="factors-row">
            <section className="dashboard-section strengths-box">
              <h3 className="section-title success-color">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="title-icon">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                Key Strengths
              </h3>
              <ul className="factors-list">
                {strengths.map((item, index) => (
                  <li key={index}>
                    <span className="bullet success">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="dashboard-section risks-box">
              <h3 className="section-title danger-color">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="title-icon">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
                  <line x1="12" y1="9" x2="12" y2="13"></line>
                  <line x1="12" y1="17" x2="12.01" y2="17"></line>
                </svg>
                Risk Factors
              </h3>
              <ul className="factors-list">
                {risks.map((item, index) => (
                  <li key={index}>
                    <span className="bullet danger">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Right side panel */}
        <div className="right-panel">
          {/* Confidence Score Gauge */}
          <section className="dashboard-section gauge-box">
            <h3 className="section-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="title-icon">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 6v6l4 2"></path>
              </svg>
              AI Confidence Score
            </h3>
            <div className="gauge-container">
              <div className="circular-progress" style={{ 
                background: `conic-gradient(var(--color-primary) ${report.confidence ?? 0}%, rgba(255,255,255,0.05) 0)` 
              }}>
                <div className="circular-progress-value">
                  <span className="gauge-number">{report.confidence ?? 0}%</span>
                  <span className="gauge-text">Confidence</span>
                </div>
              </div>
            </div>
          </section>

          {/* Company Details Snapshot */}
          <section className="dashboard-section details-box">
            <h3 className="section-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="title-icon">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="3" x2="9" y2="21"></line>
                <line x1="15" y1="3" x2="15" y2="21"></line>
                <line x1="3" y1="9" x2="21" y2="9"></line>
                <line x1="3" y1="15" x2="21" y2="15"></line>
              </svg>
              Asset Snapshot
            </h3>
            <div className="details-table">
              <div className="details-row">
                <span className="details-lbl">Company Name</span>
                <span className="details-val">{finance.company || "—"}</span>
              </div>
              <div className="details-row">
                <span className="details-lbl">Ticker Symbol</span>
                <span className="details-val font-mono highlighted">{finance.symbol || "—"}</span>
              </div>
              <div className="details-row">
                <span className="details-lbl">Sector/Industry</span>
                <span className="details-val">{finance.industry || "—"}</span>
              </div>
              <div className="details-row">
                <span className="details-lbl">Trading Venue</span>
                <span className="details-val">{finance.exchange || "—"}</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Full width News Section */}
      <section className="dashboard-section news-section-card">
        <h3 className="section-title">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="title-icon">
            <path d="M19 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v1h4a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1z"></path>
            <path d="M12 7.5h3"></path>
            <path d="M12 11.5h3"></path>
            <path d="M12 15.5h3"></path>
            <path d="M8 7.5H7.5V8H8v-.5zM8 11.5H7.5V12H8v-.5zM8 15.5H7.5V16H8v-.5z"></path>
          </svg>
          Recent Market News
        </h3>
        
        {news.length > 0 ? (
          <div className="news-cards-container">
            {news.map((article, index) => {
              const hasUrl = !!article.url;
              const formattedDate = article.datetime 
                ? new Date(article.datetime * 1000).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })
                : null;
              
              const CardTag = hasUrl ? "a" : "div";
              const cardProps = hasUrl 
                ? { href: article.url, target: "_blank", rel: "noopener noreferrer" }
                : {};

              return (
                <CardTag 
                  key={index} 
                  className={`news-article-card ${hasUrl ? "interactive" : ""}`}
                  {...cardProps}
                >
                  {article.image && (
                    <div className="article-image-wrap">
                      <img src={article.image} alt="" className="article-image" onError={(e) => e.target.style.display = 'none'} />
                    </div>
                  )}
                  <div className="article-body">
                    <div className="article-meta">
                      <span className="article-source-tag">{article.source}</span>
                      {formattedDate && <span className="article-date">{formattedDate}</span>}
                    </div>
                    <h4 className="article-headline">{article.headline}</h4>
                    {article.summary && <p className="article-summary-snippet">{article.summary}</p>}
                    {hasUrl && (
                      <span className="read-more-link">
                        Read full article
                        <svg className="link-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </span>
                    )}
                  </div>
                </CardTag>
              );
            })}
          </div>
        ) : (
          <div className="empty-news-box">
            <p>No recent news found for this company.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default ReportCard;