require("dotenv").config();

const env = {
  port: Number(process.env.PORT || 3000),
  databaseUrl:
    process.env.DATABASE_URL ||
    "postgres://backend_user:secretpassword@localhost:5433/siem_db",
  elasticsearchNode: process.env.ELASTICSEARCH_NODE || "http://localhost:9200",
  alertIndex: process.env.ELASTICSEARCH_ALERT_INDEX || "security-alerts",
  defaultPageLimit: Number(process.env.DEFAULT_PAGE_LIMIT || 20),
  maxPageLimit: Number(process.env.MAX_PAGE_LIMIT || 100)
};

module.exports = env;
