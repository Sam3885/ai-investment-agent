const axios = require("axios");

const API_KEY = process.env.FINNHUB_API_KEY;

async function getCompanyNews(company) {

    try {

        const search = await axios.get(
            "https://finnhub.io/api/v1/search",
            {
                params: {
                    q: company,
                    token: API_KEY
                }
            }
        );

        if (!search.data.result.length) {
            return [];
        }

        const symbol = search.data.result[0].symbol;

        const today = new Date();

        const from = new Date();

        from.setDate(today.getDate() - 7);

        const formatDate = (date) =>
            date.toISOString().split("T")[0];

        const news = await axios.get(
            "https://finnhub.io/api/v1/company-news",
            {
                params: {
                    symbol,
                    from: formatDate(from),
                    to: formatDate(today),
                    token: API_KEY
                }
            }
        );

        return news.data.slice(0, 5);

    } catch (err) {

        console.error(err);

        return [];

    }

}

module.exports = {
    getCompanyNews
};