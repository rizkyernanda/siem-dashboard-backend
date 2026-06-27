const wrapper = require("../../utils/apiResponse");
const validator = require("../../utils/payloadValidator");
const httpStatusCode = require("../../utils/httpStatusCode");
const highlightedIpController = require("../controllers/highlightedIpController");
const highlightedIpValidator = require("../../validators/highlightedIpValidator");

const createHighlightedIp = async (req, res) => {
  const payload = req.body;
  const validatePayload = validator.isValidPayload(
    payload,
    highlightedIpValidator.createHighlightedIp
  );
  const postRequest = async (result) => {
    if (result.err) {
      return result;
    }

    return highlightedIpController.createHighlightedIp(result.data);
  };
  const sendResponse = async (result) => {
    result.err
      ? wrapper.response(res, "fail", result, "Create highlighted IP")
      : wrapper.response(
          res,
          "success",
          result,
          "Create highlighted IP",
          httpStatusCode.CREATED
        );
  };

  return sendResponse(await postRequest(validatePayload));
};

const listHighlightedIps = async (req, res) => {
  const payload = req.query;
  const validatePayload = {
    err: false,
    data: payload
  };
  const postRequest = async (result) => {
    if (result.err) {
      return result;
    }

    return highlightedIpController.listHighlightedIps(result.data);
  };
  const sendResponse = async (result) => {
    result.err
      ? wrapper.response(res, "fail", result, "Get highlighted IP list")
      : wrapper.response(
          res,
          "success",
          result,
          "Get highlighted IP list",
          httpStatusCode.OK
        );
  };

  return sendResponse(await postRequest(validatePayload));
};

const updateHighlightedIp = async (req, res) => {
  const payload = {
    id: req.params.id,
    ...req.body
  };
  const validatePayload = validator.isValidPayload(
    payload,
    highlightedIpValidator.updateHighlightedIp
  );
  const postRequest = async (result) => {
    if (result.err) {
      return result;
    }

    return highlightedIpController.updateHighlightedIp(result.data);
  };
  const sendResponse = async (result) => {
    result.err
      ? wrapper.response(res, "fail", result, "Update highlighted IP")
      : wrapper.response(
          res,
          "success",
          result,
          "Update highlighted IP",
          httpStatusCode.OK
        );
  };

  return sendResponse(await postRequest(validatePayload));
};

const deleteHighlightedIp = async (req, res) => {
  const payload = {
    id: req.params.id
  };
  const validatePayload = validator.isValidPayload(
    payload,
    highlightedIpValidator.deleteHighlightedIp
  );
  const postRequest = async (result) => {
    if (result.err) {
      return result;
    }

    return highlightedIpController.deleteHighlightedIp(result.data);
  };
  const sendResponse = async (result) => {
    result.err
      ? wrapper.response(res, "fail", result, "Delete highlighted IP")
      : wrapper.response(
          res,
          "success",
          result,
          "Delete highlighted IP",
          httpStatusCode.OK
        );
  };

  return sendResponse(await postRequest(validatePayload));
};

const getHighlightedIpActivity = async (req, res) => {
  const payload = req.query;
  const validatePayload = {
    err: false,
    data: payload
  };
  const postRequest = async (result) => {
    if (result.err) {
      return result;
    }

    return highlightedIpController.getHighlightedIpActivity(result.data);
  };
  const sendResponse = async (result) => {
    result.err
      ? wrapper.response(res, "fail", result, "Get highlighted IP activity")
      : wrapper.response(
          res,
          "success",
          result,
          "Get highlighted IP activity",
          httpStatusCode.OK
        );
  };

  return sendResponse(await postRequest(validatePayload));
};

module.exports = {
  createHighlightedIp,
  listHighlightedIps,
  updateHighlightedIp,
  deleteHighlightedIp,
  getHighlightedIpActivity
};
