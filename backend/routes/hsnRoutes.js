const express = require("express");

const router = express.Router();

const {
    getHsn,
    createHsn,
    updateHsn,
    deleteHsn
}
=
require("../controllers/hsnController");

router.get("/", getHsn);

router.post("/", createHsn);

router.put("/:id", updateHsn);

router.delete("/:id", deleteHsn);

module.exports = router;