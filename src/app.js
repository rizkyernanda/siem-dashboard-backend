const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const swaggerUi = require("swagger-ui-express");
const alertRoutes = require("./modules/routes/alertRoutes");
const highlightedIpRoutes = require("./modules/routes/highlightedIpRoutes");
const healthRoutes = require("./modules/routes/healthRoutes");
const errorHandler = require("./middleware/errorHandler");
const openApiSpec = require("./docs/openapi");
const { successResponse, errorResponse } = require("./utils/apiResponse");
const httpStatusCode = require("./utils/httpStatusCode");

const app = express();

app.use(
  helmet({
    contentSecurityPolicy: false
  })
);
app.use(cors());
app.use(express.json());
app.use(morgan("combined"));

app.get("/api-docs.json", (req, res) => {
  res.json(openApiSpec);
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(openApiSpec));

app.get("/", (req, res) => {
  successResponse(res, "SIEM backend API is running");
});

app.use("/api", healthRoutes);
app.use("/api", alertRoutes);
app.use("/api", highlightedIpRoutes);

app.use((req, res) => {
  errorResponse(res, "Route not found", httpStatusCode.NOT_FOUND);
});

app.use(errorHandler);

module.exports = app;
