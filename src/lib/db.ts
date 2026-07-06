import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// Use import.meta.dirname (Node 21+) to resolve relative to this file,
// falling back to process.cwd().
const projectRoot = import.meta.dirname
  ? path.resolve(import.meta.dirname, '../..')
  : process.cwd();

let dbPath = path.resolve(process.cwd(), 'tasks.db');
if (!fs.existsSync(dbPath)) {
  dbPath = path.resolve(projectRoot, 'tasks.db');
}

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
