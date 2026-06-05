const express = require("express");

const router = express.Router();

const {
    getPriceLists,
    createPriceList,
    updatePriceList,
    deletePriceList
}
=
require("../controllers/priceListController");

router.get("/", getPriceLists);

router.post("/", createPriceList);

router.put("/:id", updatePriceList);

router.delete("/:id", deletePriceList);

module.exports = router;