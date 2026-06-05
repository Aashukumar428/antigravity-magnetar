const express = require("express");

const router = express.Router();

const {
    getAddresses,
    getAddress,
    createAddress,
    updateAddress,
    deleteAddress
}
=
require("../controllers/partyAddressController");

router.get("/", getAddresses);

router.get("/:id", getAddress);

router.post("/", createAddress);

router.put("/:id", updateAddress);

router.delete("/:id", deleteAddress);

module.exports = router;