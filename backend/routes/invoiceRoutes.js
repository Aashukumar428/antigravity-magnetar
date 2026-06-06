const express =
require("express");

const router =
express.Router();

const {

    convertToInvoice

}
=
require(
"../controllers/invoiceController"
);

router.post(
    "/:id/convert",
    convertToInvoice
);

module.exports = router;