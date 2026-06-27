const {
  successResponse,
  errorResponse
} = require("../../utils/apiResponse");
const { isValidPayload } = require("../../utils/payloadValidator");
const httpStatusCode = require("../../utils/httpStatusCode");
const alertController = require("../controllers/alertController");
const alertValidator = require("../../validators/alertValidator");

const getAlerts = async (req, res) => {
  const validation = isValidPayload(req.query, alertValidator.getAlerts);

  if (validation.err) {
    return errorResponse(
      res,
      "Get alert logs",
      validation.statusCode,
      validation.data
    );
  }

  const result = await alertController.getAlerts(validation.data);

  return successResponse(
    res,
    "Get alert logs",
    result.data,
    result.meta,
    httpStatusCode.OK
  );
};

const getTopTargetedAssets = async (req, res) => {
  const result = await alertController.getTopTargetedAssets();

  return successResponse(
    res,
    "Get top targeted assets",
    result.data,
    result.meta,
    httpStatusCode.OK
  );
};

module.exports = {
  getAlerts,
  getTopTargetedAssets
};
