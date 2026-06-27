const express = require("express");
const alertHandler = require("../handlers/alertHandler");
const asyncHandler = require("../../utils/asyncHandler");

const router = express.Router();

router.get("/alerts", asyncHandler(alertHandler.getAlerts));
router.get(
  "/dashboard/top-targeted-assets",
  asyncHandler(alertHandler.getTopTargetedAssets)
);

module.exports = router;
