const express =
require("express");

const router =
express.Router();

const {

    getSalesOrders,

    getSalesOrderById,

    createSalesOrder

} 
=
require(
"../controllers/salesOrderController"
);

router.get(
    "/",
    getSalesOrders
);

router.get(
    "/:id",
    getSalesOrderById
);

router.post(
    "/",
    createSalesOrder
);

module.exports = router;
