# 🤖 AI Investment Research Agent

An AI-powered investment analysis platform that helps users evaluate publicly traded companies using **live financial data**, **latest market news**, and **LLM-generated investment insights**.

## 🚀 Features
- 📊 Live financial data using Finnhub API
- 📰 Latest company news
- 🤖 AI-powered investment recommendation using Google Gemini
- 📈 Confidence score for each recommendation
- 💪 Strength and risk analysis
- 📱 Responsive multi-page React application

## 🛠️ Tech Stack

**Frontend**
- React
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js

**AI & APIs**
- Google Gemini
- LangChain
- Finnhub API

**Deployment**
- Render (Backend)
- Vercel (Frontend)

## ⚙️ How It Works

1. User enters a company name.
2. Backend fetches live financial data and recent news from Finnhub.
3. LangChain prepares the prompt for Gemini.
4. Gemini analyzes the company.
5. The frontend displays:
   - Investment Decision
   - Confidence Score
   - AI Summary
   - Financial Data
   - Company News
   - Strengths & Risks

## 📂 Project Structure

```text
ai-investment-agent/
│
├── backend/
├── frontend/
├── README.md
└── .env.example
```

## 🔧 Installation

### Clone Repository

```bash
git clone <repository-url>
cd ai-investment-agent
```

### Backend

```bash
cd backend
npm install
```

Create a `.env` file:

```env
GEMINI_API_KEY=your_gemini_api_key
FINNHUB_API_KEY=your_finnhub_api_key
```

Run:

```bash
npm start
```

### Frontend

```bash
cd frontend
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://localhost:5000
```

Run:

```bash
npm run dev
```

## 🧠 Architecture

```text
React Frontend
      │
      ▼
Express Backend
      │
      ├──► Finnhub API
      │        │
      │        ▼
      │  Financial Data & News
      │
      ▼
LangChain
      │
      ▼
Google Gemini
      │
      ▼
Investment Report
```

## 📊 Example Output

**Tesla**
- Decision: PASS
- Confidence: 90%
- Live Financial Data
- Company News
- AI Summary
- Strengths & Risks

## ⚖️ Key Decisions

- Used **LangChain** for structured LLM workflows.
- Used **Finnhub API** for real-time financial data and news.
- Built a multi-page React application for better user experience.
- Deployed backend on Render and frontend on Vercel.

**Trade-offs**
- No historical stock charts.
- No authentication.
- Analysis is based on live market data rather than SEC filings.

## 🔮 Future Improvements

- Multi-agent workflow using LangGraph
- Historical stock charts
- Portfolio tracking
- Company comparison
- PDF report generation
- Watchlists
- Authentication
- AI chat assistant

## 👨‍💻 Author

**Saksham Thakur**

Built as an AI-powered full-stack application demonstrating LLM integration, real-time financial analysis, and modern web development practices.
