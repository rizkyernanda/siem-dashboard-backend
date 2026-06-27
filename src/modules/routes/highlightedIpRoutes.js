const express = require("express");
const highlightedIpHandler = require("../handlers/highlightedIpHandler");
const asyncHandler = require("../../utils/asyncHandler");

const router = express.Router();

router.post(
  "/highlighted-ips",
  asyncHandler(highlightedIpHandler.createHighlightedIp)
);
router.get(
  "/highlighted-ips",
  asyncHandler(highlightedIpHandler.listHighlightedIps)
);
router.patch(
  "/highlighted-ips/:id",
  asyncHandler(highlightedIpHandler.updateHighlightedIp)
);
router.delete(
  "/highlighted-ips/:id",
  asyncHandler(highlightedIpHandler.deleteHighlightedIp)
);
router.get(
  "/highlighted-ips/activity",
  asyncHandler(highlightedIpHandler.getHighlightedIpActivity)
);

module.exports = router;
