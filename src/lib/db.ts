import Database from 'better-sqlite3';
import path from 'path';

// Singleton pattern for SQLite in Next.js Dev Mode
const declareGlobal = global as unknown as { db: Database.Database | undefined };

const dbPath = path.resolve(process.cwd(), 'vault.sqlite');

if (!declareGlobal.db) {
  declareGlobal.db = new Database(dbPath, { timeout: 15000 });
  declareGlobal.db.pragma('journal_mode = WAL');

  // Initialize schema once
  declareGlobal.db.exec(`
      CREATE TABLE IF NOT EXISTS sessions (
        id TEXT PRIMARY KEY,
        date TEXT,
        name TEXT,
        industry TEXT,
        size TEXT,
        stage TEXT,
        healthScore TEXT,
        region TEXT,
        revenueRange TEXT,
        fundingStatus TEXT,
        goals TEXT
      );

      CREATE TABLE IF NOT EXISTS strategy_points (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        session_id TEXT,
        title TEXT,
        desc TEXT,
        category TEXT,
        FOREIGN KEY (session_id) REFERENCES sessions (id) ON DELETE CASCADE
      );
    `);
}

const db = declareGlobal.db;
export default db;
