const model = require("../services/geminiService");

async function decisionAgent(state) {

    console.log("Decision Agent Running...");

    const finance = state.finance;

    const prompt = `
You are an experienced investment analyst.

Company:
${finance.company}

Industry:
${finance.industry}

Exchange:
${finance.exchange}

Current Price:
${finance.currentPrice}

Today's High:
${finance.high}

Today's Low:
${finance.low}

Previous Close:
${finance.previousClose}

Return ONLY JSON.

{
"company":"",
"decision":"INVEST or PASS",
"confidence":0,
"summary":"",
"strengths":[],
"risks":[]
}
`;

    const response = await model.invoke(prompt);

    let result = response.content;

    result = result
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(result);

}

module.exports = decisionAgent;