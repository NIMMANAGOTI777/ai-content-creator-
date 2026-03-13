const express = require("express");
const router = express.Router();
const { generateReelScripts } = require("../controllers/reelController");

router.post("/reel-scripts", generateReelScripts);

module.exports = router;
