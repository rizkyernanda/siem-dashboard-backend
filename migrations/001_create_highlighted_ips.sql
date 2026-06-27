CREATE TABLE IF NOT EXISTS highlighted_ips (
  id SERIAL PRIMARY KEY,
  ip_address INET NOT NULL UNIQUE,
  label VARCHAR(100),
  reason TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_highlighted_ips_is_active
  ON highlighted_ips (is_active);

CREATE INDEX IF NOT EXISTS idx_highlighted_ips_ip_address
  ON highlighted_ips (ip_address);
