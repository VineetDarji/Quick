const { normalizeSalary } = require("../core/salary.core");
const { calculateHRAExemption } = require("../core/hra.core");
const { calculateDeductions } = require("../core/deductions.core");

const { calculateOldRegime } = require("../regimes/oldRegime");
const { calculateNewRegime } = require("../regimes/newRegime");

function runTaxEngine(input) {
  // 1️⃣ Normalize salary
  const salary = normalizeSalary(input);

  // 2️⃣ HRA exemption
  const hraResult = calculateHRAExemption({
    basic: salary.annualBasic,
    hra: salary.annualHRA,
    rentPaid: input.hraDetails?.rentPaid || 0,
    metroCity: input.hraDetails?.metroCity || false,
  });

  // 3️⃣ Gross Total Income (after HRA)
  const grossTotalIncome =
    salary.grossTotalIncome - hraResult.exemptedHRA;

  // 4️⃣ Deductions
  const deductions = calculateDeductions(
    input.deductions,
    salary.annualProfessionalTax
  );

  // 5️⃣ Taxable Income
  const taxableIncome =
    grossTotalIncome - deductions.totalDeductions;

  // 6️⃣ Tax calculations
  const oldRegime = calculateOldRegime(taxableIncome);
  const newRegime = calculateNewRegime(taxableIncome);

  // 7️⃣ Comparison
  const betterRegime =
    oldRegime.totalTax < newRegime.totalTax
      ? "OLD REGIME"
      : "NEW REGIME";

  const taxSaved = Math.abs(
    oldRegime.totalTax - newRegime.totalTax
  );

  return {
    inputSummary: salary,
    hra: hraResult,
    deductions,
    grossTotalIncome,
    taxableIncome,
    oldRegime,
    newRegime,
    comparison: {
      betterRegime,
      taxSaved,
    },
  };
}

module.exports = { runTaxEngine };
