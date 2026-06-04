const express = require("express");
const cors = require("cors");
require("dotenv").config();

const companyRoutes = require("./routes/companyRoutes");
const partyRoutes = require("./routes/partyRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/companies", companyRoutes);
app.use("/api/parties", partyRoutes);

app.get("/", (req, res) => {
    res.json({
        success: true,
        app: "BusinessBuddy ERP",
        status: "Running 🚀",
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 ERP Server Running On Port ${PORT}`);
});