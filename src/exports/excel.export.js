const ExcelJS = require("exceljs");

async function exportComparisonToExcel(data, filePath) {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Tax Comparison");

  sheet.addRow(["Field", "Old Regime", "New Regime"]);

  sheet.addRow([
    "Taxable Income",
    data.old.taxableIncome || "",
    data.new.taxableIncome || "",
  ]);

  sheet.addRow([
    "Tax Before Cess",
    data.old.taxBeforeCess,
    data.new.taxBeforeCess,
  ]);

  sheet.addRow(["Cess", data.old.cess, data.new.cess]);
  sheet.addRow(["Total Tax", data.old.totalTax, data.new.totalTax]);

  sheet.addRow([]);
  sheet.addRow(["Best Regime", data.comparison.betterRegime]);
  sheet.addRow(["Tax Saved", Math.round(data.comparison.taxSaved)]);

  await workbook.xlsx.writeFile(filePath);
}

module.exports = {
  exportComparisonToExcel,
};
