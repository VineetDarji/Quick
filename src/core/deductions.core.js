
function calculateDeductions(input) {
  const {
    section80C = 0,
    section80D = 0,
    section80CCD1B = 0,
    section80G = 0,
    professionalTax = 0,
  } = input;

  const capped80C = Math.min(section80C, 150000);
  const capped80CCD1B = Math.min(section80CCD1B, 50000);

  const totalDeductions =
    capped80C +
    section80D +
    capped80CCD1B +
    section80G +
    professionalTax;

  return {
    capped80C,
    capped80CCD1B,
    totalDeductions,
  };
}

module.exports = {
  calculateDeductions,
};
