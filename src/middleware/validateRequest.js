const HttpError = require("../utils/httpError");
const httpStatusCode = require("../utils/httpStatusCode");

function formatValidationDetails(details) {
  return details.map((detail) => ({
    field: detail.path.join("."),
    message: detail.message
  }));
}

function validateRequest(schema) {
  return (req, res, next) => {
    const sources = ["params", "query", "body"];

    for (const source of sources) {
      if (!schema[source]) {
        continue;
      }

      const { error, value } = schema[source].validate(req[source], {
        abortEarly: false,
        stripUnknown: true
      });

      if (error) {
        return next(
          new HttpError(
            httpStatusCode.BAD_REQUEST,
            "Validation failed",
            formatValidationDetails(error.details)
          )
        );
      }

      req[source] = value;
    }

    return next();
  };
}

module.exports = validateRequest;
