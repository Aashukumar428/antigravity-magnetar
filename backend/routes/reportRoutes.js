const express =
require("express");

const router =
express.Router();

const {
    authenticate
} =
require(
    "../middleware/authMiddleware"
);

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
    authenticate,
    getOutstandingReport
);

router.get(
    "/customer-statement/:partyId",
    authenticate,
    getCustomerStatement
);

router.get(
    "/aging",
    authenticate,
    getAgingReport
);

module.exports = router;