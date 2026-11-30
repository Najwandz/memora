-- =============================================================================
-- Memora — Skema Database (PostgreSQL / SQLite-compatible)
-- =============================================================================
-- Jalankan sekali saat setup pertama kali:
--   psql -d memora_db -f schema.sql
-- atau untuk SQLite:
--   sqlite3 memora.db < schema.sql
-- =============================================================================

-- Tabel pengguna
CREATE TABLE IF NOT EXISTS users (
    id          TEXT        PRIMARY KEY,
    username    TEXT        NOT NULL UNIQUE,
    email       TEXT        UNIQUE,
    is_premium  INTEGER     NOT NULL DEFAULT 0,
    created_at  TIMESTAMP   NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Tabel riwayat simulasi
CREATE TABLE IF NOT EXISTS simulation_history (
    id                  TEXT      PRIMARY KEY,
    user_id             TEXT      REFERENCES users(id) ON DELETE SET NULL,
    algorithm           TEXT      NOT NULL,
    mode                TEXT      NOT NULL,
    total_memory        INTEGER   NOT NULL,
    used_memory         INTEGER   NOT NULL DEFAULT 0,
    fragmentation_rate  REAL      NOT NULL DEFAULT 0.0,
    simulation_state    TEXT,
    created_at          TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_sim_user     ON simulation_history(user_id);
CREATE INDEX IF NOT EXISTS idx_sim_created  ON simulation_history(created_at DESC);
