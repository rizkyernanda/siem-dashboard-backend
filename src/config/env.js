require("dotenv").config();

const env = {
  port: Number(process.env.PORT),
  databaseUrl: process.env.DATABASE_URL,
  elasticsearchNode: process.env.ELASTICSEARCH_NODE,
  alertIndex: process.env.ELASTICSEARCH_ALERT_INDEX
};

module.exports = env;
