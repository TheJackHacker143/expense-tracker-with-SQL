const express = require("express");
const router = express.Router();
const { aunthenticate } = require("../middleware/auth");

const premiumController = require("../controllers/premiumController");
router.put("/updateStatus",aunthenticate ,premiumController.updatePremiumStatus);
router.get("/updateStatus",aunthenticate ,premiumController.getPremiumStatus);

module.exports = router;
