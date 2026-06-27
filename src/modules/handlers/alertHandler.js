const wrapper = require("../../utils/apiResponse");
const validator = require("../../utils/payloadValidator");
const httpStatusCode = require("../../utils/httpStatusCode");
const alertController = require("../controllers/alertController");
const alertValidator = require("../../validators/alertValidator");

const getAlerts = async (req, res) => {
  const payload = req.query;
  const validatePayload = validator.isValidPayload(
    payload,
    alertValidator.getAlerts
  );
  const postRequest = async (result) => {
    if (result.err) {
      return result;
    }

    return alertController.getAlerts(result.data);
  };
  const sendResponse = async (result) => {
    result.err
      ? wrapper.response(res, "fail", result, "Get alert logs")
      : wrapper.response(
          res,
          "success",
          result,
          "Get alert logs",
          httpStatusCode.OK
        );
  };

  return sendResponse(await postRequest(validatePayload));
};

const getTopTargetedAssets = async (req, res) => {
  const payload = req.query;
  const validatePayload = {
    err: false,
    data: payload
  };
  const postRequest = async (result) => {
    if (result.err) {
      return result;
    }

    return alertController.getTopTargetedAssets(result.data);
  };
  const sendResponse = async (result) => {
    result.err
      ? wrapper.response(res, "fail", result, "Get top targeted assets")
      : wrapper.response(
          res,
          "success",
          result,
          "Get top targeted assets",
          httpStatusCode.OK
        );
  };

  return sendResponse(await postRequest(validatePayload));
};

module.exports = {
  getAlerts,
  getTopTargetedAssets
};
