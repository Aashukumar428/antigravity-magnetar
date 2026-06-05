const express = require("express");

const router = express.Router();

const {
    getItemPrices,
    createItemPrice,
    updateItemPrice,
    deleteItemPrice
}
=
require("../controllers/itemPriceController");

router.get("/", getItemPrices);

router.post("/", createItemPrice);

router.put("/:id", updateItemPrice);

router.delete("/:id", deleteItemPrice);

module.exports = router;