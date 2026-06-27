const httpStatusCode = require("./httpStatusCode");

function successResponse(
  res,
  message,
  data,
  meta,
  statusCode = httpStatusCode.OK
) {
  return res.status(statusCode).json({
    success: true,
    status_code: statusCode,
    message,
    ...(meta ? { meta } : {}),
    ...(data !== undefined ? { data } : {})
  });
}

function errorResponse(
  res,
  message,
  statusCode = httpStatusCode.INTERNAL_SERVER_ERROR,
  details
) {
  return res.status(statusCode).json({
    success: false,
    status_code: statusCode,
    message,
    ...(details ? { details } : {})
  });
}

module.exports = {
  successResponse,
  errorResponse
};
