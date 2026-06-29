const { getFinancialData } = require("./services/financeService");

async function test() {
  const result = await getFinancialData("Tesla");

  console.log(result);
}

test();