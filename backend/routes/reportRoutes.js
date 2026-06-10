const express =
require("express");

const router =
express.Router();

const {
    getOutstandingReport,
    getCustomerStatement,
    getAgingReport
} =
require(
    "../controllers/reportController"
);

router.get(
    "/outstanding",
    getOutstandingReport
);

router.get(
    "/customer-statement/:partyId",
    getCustomerStatement
);

router.get(
    "/aging",
    getAgingReport
);

module.exports = router;