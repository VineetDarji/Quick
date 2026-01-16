
function normalizeSalary(input) {
  const {
    basic = 0,
    hra = 0,
    specialAllowance = 0,
    bonus = 0,
    professionalTax = 0,
    otherIncome = 0,
    isMonthly = false,
  } = input;

  const factor = isMonthly ? 12 : 1;

  const annualBasic = basic * factor;
  const annualHRA = hra * factor;
  const annualSpecial = specialAllowance * factor;
  const annualBonus = bonus * factor;
  const annualProfessionalTax = professionalTax * factor;

  const grossSalary =
    annualBasic +
    annualHRA +
    annualSpecial +
    annualBonus;

  return {
    annualBasic,
    annualHRA,
    annualSpecial,
    annualBonus,
    annualProfessionalTax,
    grossSalary,
    otherIncome,
    grossTotalIncome: grossSalary + otherIncome,
  };
}

module.exports = {
  normalizeSalary,
};
