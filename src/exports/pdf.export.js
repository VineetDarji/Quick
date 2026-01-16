const PDFDocument = require("pdfkit");
const fs = require("fs");

function exportComparisonToPDF(data, filePath) {
  const doc = new PDFDocument({ margin: 50 });
  doc.pipe(fs.createWriteStream(filePath));

  doc.fontSize(18).text("Income Tax Comparison Report", {
    align: "center",
  });

  doc.moveDown();

  doc.fontSize(12).text(`Old Regime Tax: ₹${data.old.totalTax}`);
  doc.text(`New Regime Tax: ₹${data.new.totalTax}`);
  doc.moveDown();

  doc.fontSize(14).text(
    `Best Regime: ${data.comparison.betterRegime}`,
    { underline: true }
  );

  doc.moveDown();
  doc.fontSize(12).text(
    `Tax Saved: ₹${Math.round(data.comparison.taxSaved)}`
  );

  doc.end();
}

module.exports = {
  exportComparisonToPDF,
};
