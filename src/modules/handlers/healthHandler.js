const wrapper = require("../../utils/apiResponse");
const httpStatusCode = require("../../utils/httpStatusCode");
const healthController = require("../controllers/healthController");

const getHealth = async (req, res) => {
  const payload = req.query;
  const validatePayload = {
    err: false,
    data: payload
  };
  const postRequest = async (result) => {
    if (result.err) {
      return result;
    }

    return healthController.getHealth(result.data);
  };
  const sendResponse = async (result) => {
    result.err
      ? wrapper.response(res, "fail", result, "Get health status")
      : wrapper.response(
          res,
          "success",
          result,
          "Get health status",
          httpStatusCode.OK
        );
  };

  return sendResponse(await postRequest(validatePayload));
};

module.exports = {
  getHealth
};
