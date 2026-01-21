import { SQL } from 'bun';

const dbPath = process.env.DATABASE_PATH || './data/app.sqlite';
export const sql = new SQL(dbPath, { adapter: 'sqlite' });
