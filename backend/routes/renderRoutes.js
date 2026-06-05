const express =
require("express");

const router =
express.Router();

const {
renderQuotation
}
=
require(
"../controllers/renderController"
);

router.get(
"/quotation/:id",
renderQuotation
);

module.exports =
router;