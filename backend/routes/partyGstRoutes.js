const express = require("express");

const router = express.Router();

const {
    getProfiles,
    getProfile,
    createProfile,
    updateProfile,
    deleteProfile
}
=
require("../controllers/partyGstController");

router.get("/", getProfiles);

router.get("/:id", getProfile);

router.post("/", createProfile);

router.put("/:id", updateProfile);

router.delete("/:id", deleteProfile);

module.exports = router;