const {
  successResponse,
  errorResponse
} = require("../../utils/apiResponse");
const { isValidPayload } = require("../../utils/payloadValidator");
const httpStatusCode = require("../../utils/httpStatusCode");
const highlightedIpController = require("../controllers/highlightedIpController");
const highlightedIpValidator = require("../../validators/highlightedIpValidator");

function sendValidationError(res, message, validation) {
  return errorResponse(
    res,
    message,
    validation.statusCode,
    validation.data
  );
}

const createHighlightedIp = async (req, res) => {
  const validation = isValidPayload(
    req.body,
    highlightedIpValidator.createHighlightedIp
  );

  if (validation.err) {
    return sendValidationError(res, "Create highlighted IP", validation);
  }

  const result = await highlightedIpController.createHighlightedIp(
    validation.data
  );

  return successResponse(
    res,
    "Create highlighted IP",
    result.data,
    result.meta,
    httpStatusCode.CREATED
  );
};

const listHighlightedIps = async (req, res) => {
  const result = await highlightedIpController.listHighlightedIps();

  return successResponse(
    res,
    "Get highlighted IP list",
    result.data,
    result.meta,
    httpStatusCode.OK
  );
};

const updateHighlightedIp = async (req, res) => {
  const payload = {
    id: req.params.id,
    ...req.body
  };
  const validation = isValidPayload(
    payload,
    highlightedIpValidator.updateHighlightedIp
  );

  if (validation.err) {
    return sendValidationError(res, "Update highlighted IP", validation);
  }

  const result = await highlightedIpController.updateHighlightedIp(
    validation.data
  );

  return successResponse(
    res,
    "Update highlighted IP",
    result.data,
    result.meta,
    httpStatusCode.OK
  );
};

const deleteHighlightedIp = async (req, res) => {
  const validation = isValidPayload(
    { id: req.params.id },
    highlightedIpValidator.deleteHighlightedIp
  );

  if (validation.err) {
    return sendValidationError(res, "Delete highlighted IP", validation);
  }

  await highlightedIpController.deleteHighlightedIp(validation.data);

  return successResponse(
    res,
    "Delete highlighted IP",
    undefined,
    undefined,
    httpStatusCode.OK
  );
};

const getHighlightedIpActivity = async (req, res) => {
  const result = await highlightedIpController.getHighlightedIpActivity();

  return successResponse(
    res,
    "Get highlighted IP activity",
    result.data,
    result.meta,
    httpStatusCode.OK
  );
};

module.exports = {
  createHighlightedIp,
  listHighlightedIps,
  updateHighlightedIp,
  deleteHighlightedIp,
  getHighlightedIpActivity
};
