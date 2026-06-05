const express = require("express");

const router = express.Router();

const {
    getCustomerPrices,
    createCustomerPrice,
    updateCustomerPrice,
    deleteCustomerPrice
}
=
require("../controllers/customerPricingController");

router.get(
    "/",
    getCustomerPrices
);

router.post(
    "/",
    createCustomerPrice
);

router.put(
    "/:id",
    updateCustomerPrice
);

router.delete(
    "/:id",
    deleteCustomerPrice
);

module.exports = router;