function validateTaxInput(body) {
  const errors = [];

  const numberFields = [
    "basic",
    "hra",
    "specialAllowance",
    "bonus",
    "professionalTax",
    "otherIncome",
  ];

  numberFields.forEach((field) => {
    if (body[field] !== undefined) {
      if (typeof body[field] !== "number" || body[field] < 0) {
        errors.push(`${field} must be a non-negative number`);
      }
    }
  });

  if (body.isMonthly !== undefined && typeof body.isMonthly !== "boolean") {
    errors.push("isMonthly must be boolean");
  }

  // HRA validation
  if (body.hraDetails) {
    const { rentPaid, metroCity } = body.hraDetails;

    if (typeof rentPaid !== "number" || rentPaid < 0) {
      errors.push("hraDetails.rentPaid must be a non-negative number");
    }

    if (typeof metroCity !== "boolean") {
      errors.push("hraDetails.metroCity must be boolean");
    }
  }

  // Deductions validation
  if (body.deductions) {
    Object.entries(body.deductions).forEach(([key, value]) => {
      if (typeof value !== "number" || value < 0) {
        errors.push(`deduction ${key} must be a non-negative number`);
      }
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
}

module.exports = {
  validateTaxInput,
};
