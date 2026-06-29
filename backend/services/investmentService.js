const model = require("./geminiService");
const { getFinancialData } = require("./financeService");
const { getCompanyNews } = require("./newsService");

async function analyzeCompany(company) {

    // Finance Agent
    const financialData = await getFinancialData(company);

    if (!financialData) {
        throw new Error("Unable to fetch financial data.");
    }

    // News Agent
    const news = await getCompanyNews(company);

    const headlines = news
        .map((article) => `- ${article.headline}`)
        .join("\n");

    // Decision Agent Prompt
    const prompt = `
You are Warren Buffett's AI investment analyst.

Analyze the company using BOTH:

1. Live Financial Data
2. Latest News Headlines

==========================
Financial Data
==========================

Company Name:
${financialData.company}

Stock Symbol:
${financialData.symbol}

Industry:
${financialData.industry}

Exchange:
${financialData.exchange}

Current Price:
${financialData.currentPrice}

Today's High:
${financialData.high}

Today's Low:
${financialData.low}

Previous Close:
${financialData.previousClose}

==========================
Latest News
==========================

${headlines}

==========================
Instructions
==========================

Use BOTH the financial information and the recent news before making your recommendation.

Return ONLY valid JSON.

{
  "company":"",
  "decision":"INVEST or PASS",
  "confidence":0,
  "summary":"",
  "strengths":[],
  "risks":[]
}

Rules:
- confidence between 0 and 100
- exactly 3 strengths
- exactly 3 risks
- summary should be 2-3 sentences
- return only JSON
`;

    const response = await model.invoke(prompt);

    let result = response.content;

    result = result
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    const report = JSON.parse(result);

    report.financialData = financialData;

    report.news = news;

    return report;
}

module.exports = {
    analyzeCompany,
};