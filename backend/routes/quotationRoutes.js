const express =
require("express");

const router =
express.Router();

const {

    getQuotations,

    getQuotationById,

    createQuotation,

    convertToSalesOrder,

    deleteQuotation

}
=
require(
"../controllers/quotationController"
);

router.get(
    "/",
    getQuotations
);

router.get(
    "/:id",
    getQuotationById
);

router.post(
    "/",
    createQuotation
);

router.post(
    "/:id/convert-to-sales-order",
    convertToSalesOrder
);

router.delete(
    "/:id",
    deleteQuotation
);

module.exports = router;