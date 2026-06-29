import { useState } from "react";
import SearchBar from "../components/SearchBar";
import Loading from "../components/Loading";
import ReportCard from "../components/ReportCard";
import api from "../services/apiService";

import "./Analyze.css";

function Analyze() {
  const [company, setCompany] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");

  const analyzeCompany = async (overrideCompany) => {
    const target = typeof overrideCompany === "string" ? overrideCompany : company;
    if (!target.trim()) {
      setError("Please enter a company name.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setReport(null);

      const response = await api.post("/analyze", {
        company: target,
      });

      setReport(response.data);
    } catch (err) {
      console.error(err);
      setError("Unable to analyze the company. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analyze-page">

      <section className="analyze-hero">

        <h1>AI Company Analysis</h1>

        <p>
          Enter a publicly traded company name or stock symbol.
          Our AI combines live financial data and recent market
          news to generate an intelligent investment report.
        </p>

      </section>

      <SearchBar
        company={company}
        setCompany={setCompany}
        onAnalyze={analyzeCompany}
        loading={loading}
      />

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading && <Loading />}

      {report && (
        <ReportCard report={report} />
      )}

    </div>
  );
}

export default Analyze;