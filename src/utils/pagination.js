const env = require("../config/env");
const HttpError = require("./httpError");
const httpStatusCode = require("./httpStatusCode");

function parsePositiveInteger(value, fallback, fieldName) {
  if (value === undefined) {
    return fallback;
  }

  const number = Number(value);
  if (!Number.isInteger(number) || number < 1) {
    throw new HttpError(
      httpStatusCode.BAD_REQUEST,
      `${fieldName} must be a positive integer`
    );
  }

  return number;
}

function parsePagination(query) {
  const page = parsePositiveInteger(query.page, 1, "page");
  const requestedLimit = parsePositiveInteger(
    query.limit,
    env.defaultPageLimit,
    "limit"
  );
  const limit = Math.min(requestedLimit, env.maxPageLimit);
  const from = (page - 1) * limit;

  return {
    page,
    limit,
    from
  };
}

module.exports = {
  parsePagination
};
