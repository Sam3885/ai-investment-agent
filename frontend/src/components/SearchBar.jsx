import "./SearchBar.css";

function SearchBar({
  company,
  setCompany,
  onAnalyze,
  loading,
}) {
  const suggestions = [
    { symbol: "AAPL", name: "Apple" },
    { symbol: "NVDA", name: "NVIDIA" },
    { symbol: "MSFT", name: "Microsoft" },
    { symbol: "TSLA", name: "Tesla" },
    { symbol: "AMZN", name: "Amazon" },
  ];

  const handleSuggestionClick = (symbol) => {
    if (loading) return;
    setCompany(symbol);
    onAnalyze(symbol);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onAnalyze();
    }
  };

  return (
    <div className="search-wrapper">
      <div className="search-container">
        <div className="search-input-wrap">
          <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input
            type="text"
            placeholder="Enter company name or stock ticker..."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={loading}
          />
        </div>

        <button
          className="search-button"
          onClick={() => onAnalyze()}
          disabled={loading}
        >
          {loading ? (
            <span className="btn-loading-content">
              <svg className="btn-spinner" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </span>
          ) : (
            "Analyze"
          )}
        </button>
      </div>

      <div className="suggestions-container">
        <span className="suggestions-label">Popular Tickers:</span>
        <div className="suggestions-list">
          {suggestions.map((item) => (
            <button
              key={item.symbol}
              className="suggestion-chip"
              onClick={() => handleSuggestionClick(item.symbol)}
              disabled={loading}
              title={item.name}
            >
              <span className="chip-symbol">{item.symbol}</span>
              <span className="chip-name">{item.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default SearchBar;