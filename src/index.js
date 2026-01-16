const path = require("path");

const { normalizeSalary } = require("./core/salary.core");
const { calculateHRA } = require("./core/hra.core");
const { calculateDeductions } = require("./core/deductions.core");
const { calculateOldRegimeTax } = require("./regimes/oldRegime");
const { calculateNewRegimeTax } = require("./regimes/newRegime");
const { compareRegimes } = require("./compare");
const { exportComparisonToExcel } = require("./exports/excel.export");
const { exportComparisonToPDF } = require("./exports/pdf.export");

async function main() {
  const salary = normalizeSalary({
    basic: 50000,
    hra: 20000,
    specialAllowance: 10000,
    bonus: 50000,
    professionalTax: 200,
    otherIncome: 30000,
    isMonthly: true,
  });

  const hra = calculateHRA({
    basic: salary.annualBasic,
    hraReceived: salary.annualHRA,
    rentPaid: 180000,
    isMetro: true,
  });

  const deductions = calculateDeductions({
    section80C: 180000,
    section80D: 25000,
    section80CCD1B: 60000,
    professionalTax: salary.annualProfessionalTax,
  });

  const oldTaxableIncome =
    salary.grossTotalIncome -
    hra.exemptedHRA -
    deductions.totalDeductions;

  const oldTax = calculateOldRegimeTax(oldTaxableIncome);
  const newTax = calculateNewRegimeTax(
    salary.grossTotalIncome
  );

  const comparison = compareRegimes(oldTax, newTax);

  const filePath = path.join(
    __dirname,
    "tax_comparison.xlsx"
  );

  await exportComparisonToExcel(
    {
      old: oldTax,
      new: newTax,
      comparison,
    },
    filePath
  );

  console.log("Excel file generated successfully");

  const pdfPath = path.join(
  __dirname,
  "tax_comparison.pdf"
);

exportComparisonToPDF(
  {
    old: oldTax,
    new: newTax,
    comparison,
  },
  pdfPath
);

console.log("PDF file generated successfully")

}

main();
