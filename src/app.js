const express = require("express");
const cors = require("cors");

const taxRoutes = require("./routes/tax.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/tax", taxRoutes);

module.exports = app;
