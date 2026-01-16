
// function calculateHRA({
//   basic,
//   hraReceived,
//   rentPaid,
//   isMetro = false,
// }) {
//   const limitByCity = isMetro ? 0.5 : 0.4;

//   const option1 = hraReceived;
//   const option2 = basic * limitByCity;
//   const option3 = Math.max(rentPaid - basic * 0.1, 0);

//   const exemptedHRA = Math.min(option1, option2, option3);
//   const taxableHRA = hraReceived - exemptedHRA;

//   return {
//     exemptedHRA,
//     taxableHRA,
//   };
// }

// module.exports = {
//   calculateHRA,
// };


function calculateHRAExemption({
  basicSalary,
  hraReceived,
  rentPaid,
  metroCity,
}) {
  const percentage = metroCity ? 0.5 : 0.4;

  const exemption1 = hraReceived;
  const exemption2 = rentPaid * 12 - 0.1 * basicSalary;
  const exemption3 = percentage * basicSalary;

  const hraExemption = Math.max(
    0,
    Math.min(exemption1, exemption2, exemption3)
  );

  return {
    exemption1,
    exemption2,
    exemption3,
    hraExemption,
  };
}

module.exports = {
  calculateHRAExemption,
};
