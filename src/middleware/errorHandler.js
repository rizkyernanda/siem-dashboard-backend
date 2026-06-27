const { errorResponse } = require("../utils/apiResponse");
const httpStatusCode = require("../utils/httpStatusCode");

function errorHandler(error, req, res, next) {
  if (error.code === "23505") {
    return errorResponse(res, "Data already exists", httpStatusCode.CONFLICT);
  }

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
