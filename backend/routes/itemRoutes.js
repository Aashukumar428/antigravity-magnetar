const express = require("express");

const router = express.Router();

const {
    getItems,
    getItemKpis,
    getItemById,
    getItemFilters,
    createItem,
    updateItem,
    deleteItem
}
=
require("../controllers/itemController");

router.get("/", getItems);

router.get("/filters", getItemFilters);

router.get("/kpis", getItemKpis);

router.get("/:id", getItemById);

router.post("/", createItem);

router.put("/:id", updateItem);

router.delete("/:id", deleteItem);

module.exports = router;