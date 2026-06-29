const axios = require("axios");
require("dotenv").config();

const API_KEY = process.env.FINNHUB_API_KEY;

async function getFinancialData(company) {
  try {
    // Search company
    const searchResponse = await axios.get(
      "https://finnhub.io/api/v1/search",
      {
        params: {
          q: company,
          token: API_KEY,
        },
      }
    );

    if (!searchResponse.data.result.length) {
      throw new Error("Company not found");
    }

    const symbol = searchResponse.data.result[0].symbol;

    // Quote
    const quoteResponse = await axios.get(
      "https://finnhub.io/api/v1/quote",
      {
        params: {
          symbol,
          token: API_KEY,
        },
      }
    );

    // Company Profile
    const profileResponse = await axios.get(
      "https://finnhub.io/api/v1/stock/profile2",
      {
        params: {
          symbol,
          token: API_KEY,
        },
      }
    );

    return {
      company: profileResponse.data.name,
      symbol,
      industry: profileResponse.data.finnhubIndustry,
      exchange: profileResponse.data.exchange,

      currentPrice: quoteResponse.data.c,
      high: quoteResponse.data.h,
      low: quoteResponse.data.l,
      open: quoteResponse.data.o,
      previousClose: quoteResponse.data.pc,
    };
  } catch (error) {
    console.error(error.response?.data || error.message);
    return null;
  }
}

module.exports = {
  getFinancialData,
};