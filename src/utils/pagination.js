const HttpError = require("./httpError");
const httpStatusCode = require("./httpStatusCode");

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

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
  const page = parsePositiveInteger(query.page, DEFAULT_PAGE, "page");
  const requestedLimit = parsePositiveInteger(
    query.limit,
    DEFAULT_LIMIT,
    "limit"
  );
  const limit = Math.min(requestedLimit, MAX_LIMIT);
  const from = (page - 1) * limit;

  return {
    page,
    limit,
    from
  };
}

module.exports = {
  DEFAULT_PAGE,
  DEFAULT_LIMIT,
  MAX_LIMIT,
  parsePagination
};
