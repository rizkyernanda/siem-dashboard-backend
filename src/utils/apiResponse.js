const httpStatusCode = require("./httpStatusCode");

function successResponse(
  res,
  message,
  data,
  meta,
  statusCode = httpStatusCode.OK
) {
  if (typeof meta === "number") {
    statusCode = meta;
    meta = undefined;
  }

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

function response(
  res,
  status,
  result,
  message,
  statusCode = httpStatusCode.INTERNAL_SERVER_ERROR
) {
  if (status === "success") {
    return successResponse(
      res,
      message,
      result.data,
      result.meta,
      statusCode
    );
  }

  return errorResponse(
    res,
    message,
    result.statusCode || statusCode,
    result.data || result.details
  );
}

module.exports = {
  successResponse,
  errorResponse,
  response
};
