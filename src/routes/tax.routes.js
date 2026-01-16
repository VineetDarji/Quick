
// const express = require("express");
// const router = express.Router();

// const { calculateOldRegime } = require("../regimes/oldRegime");
// const { calculateNewRegime } = require("../regimes/newRegime");
// const { exportToPDF } = require("../exports/pdf.export");
// const { exportToExcel } = require("../exports/excel.export");


// router.post("/compare", (req, res) => {
//   const input = req.body;
//   console.log("INPUT RECEIVED:", req.body);

//   const oldResult = calculateOldRegime(input);
//   const newResult = calculateNewRegime(input);

//   const better =
//     oldResult.totalTax < newResult.totalTax ? "OLD" : "NEW";

//   res.json({
//     oldRegime: oldResult,
//     newRegime: newResult,
//     comparison: {
//       betterRegime: better,
//       taxSaved: Math.abs(
//         oldResult.totalTax - newResult.totalTax
//       ),
//     }, 
//   });
// });

// router.post("/download/pdf", (req, res) => {
//   const filePath = "tax-report.pdf";
//   exportToPDF(req.body, filePath);
//   res.download(filePath);
// });

// router.post("/download/excel", (req, res) => {
//   const filePath = "tax-report.xlsx";
//   exportToExcel(req.body, filePath);
//   res.download(filePath);
// });

// router.get("/health", (req, res) => {
//   res.json({ status: "Tax API is running 🚀" });
// });

// module.exports = router;






// const express = require("express");
// const router = express.Router();

// const { calculateOldRegime } = require("../regimes/oldRegime");
// const { calculateNewRegime } = require("../regimes/newRegime");

// router.get("/health", (req, res) => {
//   res.json({ status: "Tax API is running 🚀" });
// });

// router.post("/compare", (req, res) => {
//   try {
//     const input = req.body;

//     console.log("INPUT RECEIVED:", input);

//     const oldRegime = calculateOldRegime(input.taxableIncome);
//     const newRegime = calculateNewRegime(input.taxableIncome);

//     res.json({
//       oldRegime,
//       newRegime
//     });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: "Internal Server Error" });
//   }
// });

// module.exports = router;


// const express = require("express");
// const router = express.Router();

// const { runTaxEngine } = require("../engine/taxEngine");

// // Health check
// router.get("/health", (req, res) => {
//   res.json({ status: "Tax API is running 🚀" });
// });

// // Main comparison API
// router.post("/compare", (req, res) => {
//   try {
//     const input = req.body;

//     console.log("INPUT RECEIVED:", input);

//     const result = runTaxEngine(input);

//     res.json(result);
//   } catch (error) {
//     console.error("TAX ENGINE ERROR:", error);
//     res.status(500).json({
//       error: "Internal Server Error",
//       message: error.message,
//     });
//   }
// });

// module.exports = router;



// const express = require("express");
// const router = express.Router();

// const { runTaxEngine } = require("../engine/taxEngine");
// const { validateTaxInput } = require("../validators/tax.validator");


// // POST → Calculate tax
// router.post("/calculate", (req, res) => {
//   try {
//         console.log("INPUT RECEIVED:", req.body);

//           const result = runTaxEngine(req.body);

//         console.log("FINAL TAX RESULT:", result);

//         return res.status(200).json(result);
//   } catch (error) {
//                     console.error("TAX ROUTE ERROR:", error);

//                     return res.status(500).json({
//                                                   error: "Tax calculation failed",
//                                                   message: error.message,
//                     });
//   }
// });

// // Health check
// router.get("/health", (req, res) => {
//   res.json({
//     status: "Tax API is running 🚀",
//   });
// });

// module.exports = router;


const express = require("express");
const router = express.Router();

const { runTaxEngine } = require("../engine/taxEngine");
const { validateTaxInput } = require("../validators/tax.validator");

router.post("/calculate", (req, res) => {
  console.log("INPUT RECEIVED:", req.body);

  const validation = validateTaxInput(req.body);

  if (!validation.isValid) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: validation.errors,
    });
  }

  try {
    const result = runTaxEngine(req.body);

    return res.json({
      success: true,
      message: "Tax calculated successfully",
      data: result,
    });
  } catch (error) {
    console.error("TAX ENGINE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Tax API is running 🚀",
  });
});

module.exports = router;
