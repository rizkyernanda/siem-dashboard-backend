const { errorResponse } = require("../utils/apiResponse");
const httpStatusCode = require("../utils/httpStatusCode");

function errorHandler(error, req, res, next) {
  const statusCode = error.statusCode || httpStatusCode.INTERNAL_SERVER_ERROR;

  if (statusCode >= httpStatusCode.INTERNAL_SERVER_ERROR) {
    console.error(error);
  }

  return errorResponse(
    res,
    error.message || "Internal server error",
    statusCode,
    error.details
  );
}

module.exports = errorHandler;
