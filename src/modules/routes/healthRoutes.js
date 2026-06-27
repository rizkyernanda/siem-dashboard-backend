const express = require("express");
const healthHandler = require("../handlers/healthHandler");
const asyncHandler = require("../../utils/asyncHandler");

const router = express.Router();

router.get("/health", asyncHandler(healthHandler.getHealth));

module.exports = router;
