const highlightedIpService = require("../services/highlightedIpService");
const alertService = require("../services/alertService");
const {
  throwDataNotFound,
  throwInternalServerError
} = require("../../utils/controllerError");

async function createHighlightedIp(payload) {
  try {
    const data = await highlightedIpService.createHighlightedIp(payload);
    if (!data) {
      throwInternalServerError(null, "Failed to create highlighted IP");
    }

    return { data };
  } catch (error) {
    throwInternalServerError(error, "Failed to create highlighted IP");
  }
}

async function listHighlightedIps() {
  try {
    const data = await highlightedIpService.listHighlightedIps();

    return {
      data,
      meta: {
        total_data: data.length
      }
    };
  } catch (error) {
    throwInternalServerError(error, "Failed to get highlighted IP list");
  }
}

async function updateHighlightedIp(payload) {
  try {
    const { id, ...body } = payload;
    const data = await highlightedIpService.updateHighlightedIp(id, body);

    if (!data) {
      throwDataNotFound("Highlighted IP not found");
    }

    return { data };
  } catch (error) {
    throwInternalServerError(error, "Failed to update highlighted IP");
  }
}

async function deleteHighlightedIp(payload) {
  try {
    const deleted = await highlightedIpService.deleteHighlightedIp(payload.id);

    if (!deleted) {
      throwDataNotFound("Highlighted IP not found");
    }

    return {};
  } catch (error) {
    throwInternalServerError(error, "Failed to delete highlighted IP");
  }
}

async function getHighlightedIpActivity() {
  try {
    const sourceIps =
      await highlightedIpService.getHighlightedIpAddresses();
    const result = await alertService.searchAlertsBySourceIps(sourceIps);

    if (result.data.length === 0) {
      throwDataNotFound("Highlighted IP activity not found");
    }

    return {
      data: result.data,
      meta: {
        total_data: result.total
      }
    };
  } catch (error) {
    throwInternalServerError(error, "Failed to get highlighted IP activity");
  }
}

module.exports = {
  createHighlightedIp,
  listHighlightedIps,
  updateHighlightedIp,
  deleteHighlightedIp,
  getHighlightedIpActivity
};
