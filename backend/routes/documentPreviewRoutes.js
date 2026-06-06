const express = require("express");

const router =
express.Router();

const {
    getQuotationPreview,
    getInvoicePreview
}
=
require(
"../controllers/documentPreviewController"
);

router.get(
    "/quotation/:id",
    getQuotationPreview
);

router.get(
    "/invoice/:id",
    getInvoicePreview
);

module.exports = router;