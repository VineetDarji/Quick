
// function calculateOldRegimeTax(taxableIncome) {
//   let tax = 0;

//   if (taxableIncome <= 250000) {
//     tax = 0;
//   } else if (taxableIncome <= 500000) {
//     tax = (taxableIncome - 250000) * 0.05;
//   } else if (taxableIncome <= 1000000) {
//     tax =
//       12500 +
//       (taxableIncome - 500000) * 0.2;
//   } else {
//     tax =
//       112500 +
//       (taxableIncome - 1000000) * 0.3;
//   }

//   const cess = tax * 0.04;
//   const totalTax = tax + cess;

//   return {
//     taxBeforeCess: tax,
//     cess,
//     totalTax,
//   };
// }

// module.exports = {
//   calculateOldRegimeTax,
// };

function calculateOldRegime(taxableIncome) {
  let tax = 0;

  if (taxableIncome <= 250000) {
    tax = 0;
  } else if (taxableIncome <= 500000) {
    tax = (taxableIncome - 250000) * 0.05;
  } else if (taxableIncome <= 1000000) {
    tax = 12500 + (taxableIncome - 500000) * 0.2;
  } else {
    tax = 112500 + (taxableIncome - 1000000) * 0.3;
  }

  const cess = tax * 0.04;

  return {
    taxBeforeCess: tax,
    cess,
    totalTax: tax + cess
  };
}

module.exports = {
  calculateOldRegime
};
