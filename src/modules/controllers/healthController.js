const db = require("../../config/connections/postgres");
const HttpError = require("../../utils/httpError");
const httpStatusCode = require("../../utils/httpStatusCode");
const { throwInternalServerError } = require("../../utils/controllerError");
const alertService = require("../services/alertService");

async function getHealth() {
  try {
    const services = {
      postgres: "down",
      elasticsearch: "down"
    };

    let healthy = true;

    try {
      await db.query("SELECT 1");
      services.postgres = "up";
    } catch (error) {
      healthy = false;
    }

    try {
      await alertService.pingElasticsearch();
      services.elasticsearch = "up";
    } catch (error) {
      healthy = false;
    }

    if (!healthy) {
      throw new HttpError(
        httpStatusCode.SERVICE_UNAVAILABLE,
        "Health check failed",
        {
          status: "unhealthy",
          services
        }
      );
    }

    return {
      data: {
        status: "healthy",
        services
      }
    };
  } catch (error) {
    throwInternalServerError(error, "Failed to get health status");
  }
}

module.exports = {
  getHealth
};
