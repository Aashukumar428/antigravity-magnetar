const express =
require("express");

const router =
express.Router();

const {
renderQuotation,
renderInvoice
}
=
require(
"../controllers/renderController"
);

router.get(
"/quotation/:id",
renderQuotation
);

router.get(
"/invoice/:id",
renderInvoice
);

module.exports =
router;