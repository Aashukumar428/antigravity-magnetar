const express =
require("express");

const router =
express.Router();

const {

    getPayments,

    getPaymentById,

    createPayment

}
=
require(
"../controllers/paymentController"
);

router.get(
    "/",
    getPayments
);

router.get(
    "/:id",
    getPaymentById
);

router.post(
    "/",
    createPayment
);

module.exports = router;