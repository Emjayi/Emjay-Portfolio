CREATE TABLE IF NOT EXISTS portfolio_contact (
  id uuid PRIMARY KEY,
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 90),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 160),
  message text NOT NULL CHECK (char_length(message) BETWEEN 1 AND 2500),
  created_at timestamptz NOT NULL DEFAULT now(),
  notified_at timestamptz,
  last_attempt_at timestamptz,
  notice_id text
);
CREATE INDEX IF NOT EXISTS portfolio_contact_recent ON portfolio_contact (created_at DESC);
CREATE TABLE IF NOT EXISTS portfolio_contact_limits (
  bucket text NOT NULL,
  scope text NOT NULL,
  interval_start bigint NOT NULL,
  hits int NOT NULL,
  PRIMARY KEY (scope, bucket, interval_start)
);
CREATE INDEX IF NOT EXISTS portfolio_contact_limit_expiry ON portfolio_contact_limits (interval_start);
CREATE TABLE IF NOT EXISTS portfolio_inbox_codes (
  digest text PRIMARY KEY,
  expires_at timestamptz NOT NULL
);
