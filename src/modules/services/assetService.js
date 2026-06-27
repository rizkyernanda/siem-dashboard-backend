const db = require("../../config/connections/postgres");

async function findAssets(filters = {}) {
  const conditions = [];
  const values = [];

  if (filters.department) {
    values.push(filters.department);
    conditions.push(`department_owner = $${values.length}`);
  }

  if (filters.risk) {
    values.push(filters.risk);
    conditions.push(`risk_level = $${values.length}`);
  }

  const whereClause = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";

  const result = await db.query(
    `
      SELECT id, asset_name, host_identifier_local, department_owner, risk_level
      FROM internal_infrastructure_assets
      ${whereClause}
      ORDER BY id ASC
    `,
    values
  );

  return result.rows;
}

async function findAssetsByIps(ips) {
  if (!ips.length) {
    return new Map();
  }

  const result = await db.query(
    `
      SELECT asset_name, host_identifier_local, department_owner, risk_level
      FROM internal_infrastructure_assets
      WHERE host_identifier_local = ANY($1::text[])
    `,
    [ips]
  );

  return new Map(result.rows.map((asset) => [asset.host_identifier_local, asset]));
}

module.exports = {
  findAssets,
  findAssetsByIps
};
