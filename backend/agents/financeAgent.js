const { getFinancialData } = require("../services/financeService");

async function financeAgent(state) {

    console.log("Finance Agent Running...");

    const finance = await getFinancialData(state.company);

    return {

        ...state,

        finance

    };

}

module.exports = financeAgent;