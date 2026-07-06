import Database from 'better-sqlite3';
import path from 'path';

// Instantiate the database
const dbPath = path.resolve(process.cwd(), 'tasks.db');
const db = new Database(dbPath);

// Initialize schema if not exists
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    due_date TEXT,
    priority TEXT NOT NULL,
    status TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

export default db;
