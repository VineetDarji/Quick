
// function compareRegimes(oldResult, newResult) {
//   const betterRegime =
//     oldResult.totalTax < newResult.totalTax
//       ? "OLD REGIME"
//       : "NEW REGIME";

//   const taxSaved = Math.abs(
//     oldResult.totalTax - newResult.totalTax
//   );

//   return {
//     oldRegimeTax: oldResult.totalTax,
//     newRegimeTax: newResult.totalTax,
//     betterRegime,
//     taxSaved,
//   };
// }

// module.exports = {
//   compareRegimes,
// };


const { calculateAnnualSalary } = require("./core/salary.core");
const { calculateHRAExemption } = require("./core/hra.core");
const { calculateDeductions } = require("./core/deductions.core");

function calculateTaxableIncome(input) {
  const salary = calculateAnnualSalary(input);

  const hraResult = calculateHRAExemption({
    basic: salary.annualBasic,
    hra: salary.annualHRA,
    rentPaid: input.hraDetails?.rentPaid || 0,
    metroCity: input.hraDetails?.metroCity || false
  });

  const grossTotalIncome =
    salary.grossSalary -
    hraResult.exemptedHRA +
    (input.otherIncome || 0);

  const deductions = calculateDeductions(
    input.deductions,
    salary.annualProfessionalTax
  );

  const taxableIncome =
    grossTotalIncome - deductions.totalDeductions;

  return {
    salary,
    hraResult,
    deductions,
    grossTotalIncome,
    taxableIncome
  };
}

module.exports = { calculateTaxableIncome };
