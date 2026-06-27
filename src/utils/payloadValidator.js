const httpStatusCode = require("./httpStatusCode");

function formatValidationDetails(details) {
  return details.map((detail) => ({
    field: detail.path.join("."),
    message: detail.message
  }));
}

function isValidPayload(payload, schema) {
  const { error, value } = schema.validate(payload, {
    abortEarly: false,
    stripUnknown: true
  });

  if (error) {
    return {
      err: true,
      statusCode: httpStatusCode.BAD_REQUEST,
      data: formatValidationDetails(error.details)
    };
  }

  return {
    err: false,
    data: value
  };
}

module.exports = {
  isValidPayload
};
