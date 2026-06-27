const { successResponse } = require("../../utils/apiResponse");
const httpStatusCode = require("../../utils/httpStatusCode");
const healthController = require("../controllers/healthController");

const getHealth = async (req, res) => {
  const result = await healthController.getHealth();

  return successResponse(
    res,
    "Get health status",
    result.data,
    result.meta,
    httpStatusCode.OK
  );
};

module.exports = {
  getHealth
};
