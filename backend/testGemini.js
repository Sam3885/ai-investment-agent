require("dotenv").config();

const model = require("./services/geminiService");

async function testGemini() {
  try {
    const company = "Apple";

    const prompt = `
You are an experienced investment analyst.

Analyze the company: ${company}

Return ONLY valid JSON.

Use this exact JSON structure:

{
  "company": "",
  "decision": "INVEST or PASS",
  "confidence": 0,
  "summary": "",
  "strengths": [],
  "risks": []
}

Rules:
1. Confidence must be between 0 and 100.
2. Give exactly 3 strengths.
3. Give exactly 3 risks.
4. Summary should be 2-3 sentences.
5. Do NOT return markdown.
6. Do NOT wrap the JSON inside \`\`\`.
7. Return ONLY valid JSON.
`;

    const response = await model.invoke(prompt);

    console.log(response.content);
  } catch (error) {
    console.error("Error:", error.message);
  }
}

testGemini();