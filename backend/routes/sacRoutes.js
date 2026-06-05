const express = require("express");

const router = express.Router();

const {
    getSac,
    createSac,
    updateSac,
    deleteSac
}
=
require("../controllers/sacController");

router.get("/", getSac);

router.post("/", createSac);

router.put("/:id", updateSac);

router.delete("/:id", deleteSac);

module.exports = router;