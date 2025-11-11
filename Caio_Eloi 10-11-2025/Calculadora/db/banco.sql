-- db/init.sql
CREATE TABLE IF NOT EXISTS memoria (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    valor REAL DEFAULT 0
);

INSERT OR IGNORE INTO memoria (id, valor) VALUES (1, 0);