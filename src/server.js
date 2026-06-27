const app = require("./app");
const env = require("./config/env");

app.listen(env.port, () => {
  console.log(`SIEM backend API listening on port ${env.port}`);
});
