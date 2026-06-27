const { Client } = require("@elastic/elasticsearch");
const env = require("../env");

const elasticsearch = new Client({
  node: env.elasticsearchNode
});

module.exports = elasticsearch;
