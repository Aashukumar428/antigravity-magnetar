const express = require("express");

const router = express.Router();

const {
    getUnits,
    getUnit,
    createUnit,
    updateUnit,
    deleteUnit
}
=
require("../controllers/unitController");

router.get("/", getUnits);

router.get("/:id", getUnit);

router.post("/", createUnit);

router.put("/:id", updateUnit);

router.delete("/:id", deleteUnit);

module.exports = router;