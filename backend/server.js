const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const authRoutes =
require("./routes/authRoutes");

const companyRoutes = require("./routes/companyRoutes");

const partyRoutes = require("./routes/partyRoutes");

const partyContactRoutes =
require("./routes/partyContactRoutes");

const partyAddressRoutes =
require("./routes/partyAddressRoutes");

const partyGstRoutes =
require("./routes/partyGstRoutes");

const unitRoutes =
require("./routes/unitRoutes");

const categoryRoutes =
require("./routes/categoryRoutes");

const brandRoutes =
require("./routes/brandRoutes");

const hsnRoutes =
require("./routes/hsnRoutes");

const sacRoutes =
require("./routes/sacRoutes");

const priceListRoutes =
require("./routes/priceListRoutes");

const itemRoutes =
require("./routes/itemRoutes");

const itemPriceRoutes =
require("./routes/itemPriceRoutes");

const customerPricingRoutes =
require("./routes/customerPricingRoutes");

const quotationRoutes =
require("./routes/quotationRoutes");

const salesOrderRoutes =
require("./routes/salesOrderRoutes");

const paymentRoutes =
require("./routes/paymentRoutes");

const invoiceRoutes =
require("./routes/invoiceRoutes");

const documentTemplateRoutes =
require("./routes/documentTemplateRoutes");

const documentPreviewRoutes =
require("./routes/documentPreviewRoutes");

const renderRoutes =
require("./routes/renderRoutes");

const reportRoutes =
require("./routes/reportRoutes");

const mediaRoutes =
require("./routes/mediaRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use(
    "/api/auth",
    authRoutes
);

app.use("/api/companies", companyRoutes);

app.use("/api/parties", partyRoutes);

app.use(
    "/api/party-contacts",
    partyContactRoutes
);

app.use(
    "/api/party-addresses",
    partyAddressRoutes
);

app.use(
    "/api/party-gst",
    partyGstRoutes
);

app.use(
    "/api/units",
    unitRoutes
);

app.use(
    "/api/categories",
    categoryRoutes
);

app.use(
    "/api/brands",
    brandRoutes
);

app.use(
    "/api/hsn",
    hsnRoutes
);

app.use(
    "/api/sac",
    sacRoutes
);

app.use(
    "/api/price-lists",
    priceListRoutes
);

app.use(
    "/api/items",
    itemRoutes
);

app.use(
    "/api/item-prices",
    itemPriceRoutes
);

app.use(
    "/api/customer-pricing",
    customerPricingRoutes
);

app.use(
    "/api/media",
    mediaRoutes
);

app.use(
    "/api/quotations",
    quotationRoutes
);

app.use(
    "/api/invoices",
    invoiceRoutes
);

app.use(
    "/api/sales-orders",
    salesOrderRoutes
);

app.use(
    "/api/payments",
    paymentRoutes
);

app.use(
    "/api/reports",
    reportRoutes
);

app.use(
    "/api/document-templates",
    documentTemplateRoutes
);

app.use(
    "/api/document-preview",
    documentPreviewRoutes
);

app.use(
    "/api/render",
    renderRoutes
);

app.get("/", (req, res) => {

    res.json({
        success: true,
        app: "BusinessBuddy ERP",
        status: "Running 🚀"
    });

});

const PORT =
process.env.PORT || 5000;

app.listen(
    PORT,
    () => {

        console.log(
            `🚀 ERP Server Running On Port ${PORT}`
        );

    }
);