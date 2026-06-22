const fs = require("node:fs");
const { DatabaseSync } = require("node:sqlite");

function ensureColumn(db, tableName, columnName, definition) {
  const columns = db.prepare(`PRAGMA table_info(${tableName})`).all();
  if (!columns.some((column) => column.name === columnName)) {
    db.exec(`ALTER TABLE ${tableName} ADD COLUMN ${columnName} ${definition}`);
  }
}

function createDatabase({ dataDir, databasePath }) {
  fs.mkdirSync(dataDir, { recursive: true });
  const db = new DatabaseSync(databasePath);

  db.exec(`
    CREATE TABLE IF NOT EXISTS app_state (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL DEFAULT 'student',
      group_name TEXT NOT NULL DEFAULT '',
      linked_student_id TEXT NOT NULL DEFAULT '',
      password_hash TEXT NOT NULL,
      created_at TEXT NOT NULL,
      is_active INTEGER NOT NULL DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS state_preferences (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS state_profile (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS state_accounts (
      id TEXT PRIMARY KEY,
      role TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      group_name TEXT NOT NULL,
      linked_student_id TEXT NOT NULL,
      source TEXT NOT NULL,
      is_demo INTEGER NOT NULL,
      is_active INTEGER NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS state_students (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      group_name TEXT NOT NULL,
      curator TEXT NOT NULL,
      phone TEXT NOT NULL,
      parent_contact TEXT NOT NULL,
      email TEXT NOT NULL,
      birth_date TEXT NOT NULL,
      file_number TEXT NOT NULL,
      file_status TEXT NOT NULL,
      personal_file_name TEXT NOT NULL,
      personal_file_url TEXT NOT NULL,
      address TEXT NOT NULL,
      status TEXT NOT NULL,
      risk TEXT NOT NULL,
      note TEXT NOT NULL,
      accounting_status TEXT NOT NULL DEFAULT 'none',
      remarks_2526 TEXT NOT NULL DEFAULT '',
      family_status TEXT NOT NULL DEFAULT 'standard',
      health_status TEXT NOT NULL DEFAULT 'standard',
      registration_type TEXT NOT NULL DEFAULT 'urban',
      orphan_status TEXT NOT NULL DEFAULT 'none',
      custom_info TEXT NOT NULL DEFAULT ''
    );
    CREATE TABLE IF NOT EXISTS state_events (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      group_name TEXT NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL,
      owner TEXT NOT NULL,
      status TEXT NOT NULL,
      participants INTEGER NOT NULL,
      description TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS state_entries (
      id TEXT PRIMARY KEY,
      student_id TEXT NOT NULL,
      event_id TEXT NOT NULL,
      type TEXT NOT NULL,
      category TEXT NOT NULL,
      description TEXT NOT NULL,
      measure TEXT NOT NULL,
      points INTEGER NOT NULL,
      date TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS state_messages (
      id TEXT PRIMARY KEY,
      channel TEXT NOT NULL,
      student_id TEXT NOT NULL,
      from_account_id TEXT NOT NULL,
      from_role TEXT NOT NULL,
      from_name TEXT NOT NULL,
      text TEXT NOT NULL,
      created_at TEXT NOT NULL,
      read_by_json TEXT NOT NULL,
      attachments_count INTEGER NOT NULL,
      attachments_json TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS state_year_plan (
      month_index INTEGER PRIMARY KEY,
      month TEXT NOT NULL,
      goals TEXT NOT NULL,
      tasks TEXT NOT NULL,
      result TEXT NOT NULL,
      done INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS state_group_workspaces (
      group_name TEXT PRIMARY KEY,
      profile_json TEXT NOT NULL,
      year_plan_json TEXT NOT NULL,
      materials_json TEXT NOT NULL,
      curator_records_json TEXT NOT NULL DEFAULT '{}',
      deleted_material_ids_json TEXT NOT NULL,
      deleted_file_hrefs_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  ensureColumn(db, "users", "is_active", "INTEGER NOT NULL DEFAULT 1");
  ensureColumn(db, "state_students", "accounting_status", "TEXT NOT NULL DEFAULT 'none'");
  ensureColumn(db, "state_students", "remarks_2526", "TEXT NOT NULL DEFAULT ''");
  ensureColumn(db, "state_students", "family_status", "TEXT NOT NULL DEFAULT 'standard'");
  ensureColumn(db, "state_students", "health_status", "TEXT NOT NULL DEFAULT 'standard'");
  ensureColumn(db, "state_students", "registration_type", "TEXT NOT NULL DEFAULT 'urban'");
  ensureColumn(db, "state_students", "orphan_status", "TEXT NOT NULL DEFAULT 'none'");
  ensureColumn(db, "state_students", "custom_info", "TEXT NOT NULL DEFAULT ''");
  ensureColumn(db, "state_group_workspaces", "curator_records_json", "TEXT NOT NULL DEFAULT '{}'");

  return db;
}

module.exports = { createDatabase };
