const express = require("express");

const router = express.Router();

const {
    getParties,
    getParty,
    createParty,
    updateParty,
    deleteParty
}
= require("../controllers/partyController");

router.get("/", getParties);

router.get("/:id", getParty);

router.post("/", createParty);

router.put("/:id", updateParty);

router.delete("/:id", deleteParty);

module.exports = router;