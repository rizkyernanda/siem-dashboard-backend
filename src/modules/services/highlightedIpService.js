const db = require("../../config/connections/postgres");

function mapHighlightedIp(row) {
  return {
    id: row.id,
    ip_address: row.ip_address,
    label: row.label,
    notes: row.notes,
    created_at: row.created_at,
    updated_at: row.updated_at
  };
}

async function createHighlightedIp(payload) {
  const result = await db.query(
    `
      INSERT INTO highlighted_ips (ip_address, label, notes)
      VALUES ($1, $2, $3)
      RETURNING id, ip_address, label, notes, created_at, updated_at
    `,
    [payload.ip_address, payload.label || null, payload.notes || null]
  );

  return result.rows[0] ? mapHighlightedIp(result.rows[0]) : null;
}

async function listHighlightedIps() {
  const result = await db.query(
    `
      SELECT id, ip_address, label, notes, created_at, updated_at
      FROM highlighted_ips
      ORDER BY created_at DESC, id DESC
    `
  );

  return result.rows.map(mapHighlightedIp);
}

async function listHighlightedIpsById(id) {
  const result = await db.query(
    `
      SELECT id, ip_address, label, notes, created_at, updated_at
      FROM highlighted_ips
      WHERE id = $1
    `,
    [id]
  );

  return result.rows;
}

async function updateHighlightedIp(id, payload) {
  const result = await db.query(
    `
      UPDATE highlighted_ips
      SET
        ip_address = COALESCE($2, ip_address),
        label = COALESCE($3, label),
        notes = COALESCE($4, notes),
        updated_at = NOW()
      WHERE id = $1
      RETURNING id, ip_address, label, notes, created_at, updated_at
    `,
    [
      id,
      payload.ip_address || null,
      payload.label === undefined ? null : payload.label,
      payload.notes === undefined ? null : payload.notes
    ]
  );

  return result.rows[0] ? mapHighlightedIp(result.rows[0]) : null;
}

async function deleteHighlightedIp(id) {
  const result = await db.query(
    "DELETE FROM highlighted_ips WHERE id = $1 RETURNING id",
    [id]
  );

  return result.rows[0] || null;
}

async function getHighlightedIpAddresses() {
  const result = await db.query(
    "SELECT ip_address FROM highlighted_ips ORDER BY created_at DESC, id DESC"
  );

  return result.rows.map((row) => row.ip_address);
}

module.exports = {
  createHighlightedIp,
  listHighlightedIps,
  listHighlightedIpsById,
  updateHighlightedIp,
  deleteHighlightedIp,
  getHighlightedIpAddresses
};
