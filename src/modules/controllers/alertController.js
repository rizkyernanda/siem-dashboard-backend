const { parsePagination } = require("../../utils/pagination");
const {
  throwDataNotFound,
  throwInternalServerError
} = require("../../utils/controllerError");
const alertService = require("../services/alertService");

const getAlerts = async (payload) => {
  try {
    const pagination = parsePagination(payload);
    const filters = {
      department: payload.department,
      risk: payload.risk
    };

    const result = await alertService.getFilteredAlerts(filters, pagination);
    if (!result) {
      throwInternalServerError(null, "Failed to get alert logs");
    }

    if (result.data.length === 0) {
      throwDataNotFound("Alert logs not found");
    }

    return {
      data: result.data,
      meta: {
        total_data: result.total,
        page: pagination.page,
        limit: pagination.limit
      }
    };
  } catch (error) {
    throwInternalServerError(error, "Failed to get alert logs");
  }
};

const getTopTargetedAssets = async () => {
  try {
    const data = await alertService.getTopTargetedAssets();
    if (!data) {
      throwInternalServerError(null, "Failed to get top targeted assets");
    }

    if (data.length === 0) {
      throwDataNotFound("Top targeted assets not found");
    }

    return {
      data,
      meta: {
        total_data: data.length
      }
    };
  } catch (error) {
    throwInternalServerError(error, "Failed to get top targeted assets");
  }
};

module.exports = {
  getAlerts,
  getTopTargetedAssets
};
