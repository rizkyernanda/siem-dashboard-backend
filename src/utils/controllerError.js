const HttpError = require("./httpError");
const httpStatusCode = require("./httpStatusCode");

function throwInternalServerError(error, message) {
  if (error instanceof HttpError) {
    throw error;
  }

  if (error && error.code === "23505") {
    throw new HttpError(httpStatusCode.CONFLICT, "Data already exists");
  }

  throw new HttpError(httpStatusCode.INTERNAL_SERVER_ERROR, message);
}

function throwDataNotFound(message = "Data not found") {
  throw new HttpError(httpStatusCode.NOT_FOUND, message);
}

module.exports = {
  throwInternalServerError,
  throwDataNotFound
};
