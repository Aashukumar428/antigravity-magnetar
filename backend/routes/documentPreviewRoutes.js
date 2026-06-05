const express = require("express");

const router =
express.Router();

const {
    getQuotationPreview
}
=
require(
"../controllers/documentPreviewController"
);

router.get(
    "/quotation/:id",
    getQuotationPreview
);

module.exports = router;