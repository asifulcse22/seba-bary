-- PostgreSQL (Neon) database schema for Seba Bari
-- Run this once in your Neon SQL Editor.

BEGIN;

CREATE TABLE IF NOT EXISTS users (
  id VARCHAR(64) PRIMARY KEY,
  name VARCHAR(128) NOT NULL,
  display_name_en VARCHAR(128),
  phone VARCHAR(32) NOT NULL UNIQUE,
  email VARCHAR(128),
  password_hash VARCHAR(255) NOT NULL,
  active_tier VARCHAR(32) NOT NULL DEFAULT 'personal'
    CHECK (active_tier IN ('personal', 'business', 'sub_admin')),
  wallet_balance NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  personal_balance NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  business_balance NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  sub_admin_balance NUMERIC(12, 2) NOT NULL DEFAULT 0.00,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- user_id is stored as either the user's id or phone by the two app runtimes.
CREATE TABLE IF NOT EXISTS transactions (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  date VARCHAR(64),
  type VARCHAR(32) NOT NULL
    CHECK (type IN ('deposit', 'withdraw', 'order', 'commission')),
  description TEXT,
  amount NUMERIC(12, 2) NOT NULL,
  status VARCHAR(32) NOT NULL,
  method VARCHAR(32),
  trx_id VARCHAR(64),
  phone VARCHAR(32),
  account_type VARCHAR(32),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS orders (
  id VARCHAR(64) PRIMARY KEY,
  user_id VARCHAR(64) NOT NULL,
  service_id VARCHAR(64),
  service_title VARCHAR(128),
  category VARCHAR(64),
  tier VARCHAR(32),
  customer_name VARCHAR(128),
  customer_phone VARCHAR(32),
  input_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  original_price NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  discount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  paid_amount NUMERIC(10, 2) NOT NULL DEFAULT 0.00,
  status VARCHAR(32) NOT NULL DEFAULT 'প্রক্রিয়াধীন',
  created_at VARCHAR(64),
  token_number VARCHAR(64),
  remarks TEXT
);

CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_transactions_user_id ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);

COMMIT;
