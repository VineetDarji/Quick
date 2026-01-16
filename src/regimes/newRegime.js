
// function calculateNewRegimeTax(grossTotalIncome) {
//   const STANDARD_DEDUCTION = 50000;

//   let taxableIncome = Math.max(
//     grossTotalIncome - STANDARD_DEDUCTION,
//     0
//   );

//   let tax = 0;

//   const slabs = [
//     { limit: 300000, rate: 0 },
//     { limit: 300000, rate: 0.05 },
//     { limit: 300000, rate: 0.10 },
//     { limit: 300000, rate: 0.15 },
//     { limit: 300000, rate: 0.20 },
//     { limit: Infinity, rate: 0.30 },
//   ];

//   let remainingIncome = taxableIncome;

//   for (const slab of slabs) {
//     if (remainingIncome <= 0) break;

//     const taxablePart = Math.min(remainingIncome, slab.limit);
//     tax += taxablePart * slab.rate;
//     remainingIncome -= taxablePart;
//   }

//   const cess = tax * 0.04;

//   return {
//     taxableIncome,
//     taxBeforeCess: tax,
//     cess,
//     totalTax: tax + cess,
//   };
// }

// module.exports = {
//   calculateNewRegimeTax,
// };

function calculateNewRegime(taxableIncome) {
  let tax = 0;

  if (taxableIncome <= 300000) tax = 0;
  else if (taxableIncome <= 600000)
    tax = (taxableIncome - 300000) * 0.05;
  else if (taxableIncome <= 900000)
    tax = 15000 + (taxableIncome - 600000) * 0.1;
  else if (taxableIncome <= 1200000)
    tax = 45000 + (taxableIncome - 900000) * 0.15;
  else if (taxableIncome <= 1500000)
    tax = 90000 + (taxableIncome - 1200000) * 0.2;
  else
    tax = 150000 + (taxableIncome - 1500000) * 0.3;

  const cess = tax * 0.04;

  return {
    taxBeforeCess: tax,
    cess,
    totalTax: tax + cess
  };
}

module.exports = {
  calculateNewRegime
};
