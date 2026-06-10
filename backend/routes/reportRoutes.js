const express =
require("express");

const router =
express.Router();

const {
    getOutstandingReport
}
=
require(
"../controllers/reportController"
);

router.get(
    "/outstanding",
    getOutstandingReport
);

module.exports =
router;