import { SQL } from 'bun';

const dbPath = process.env.DATABASE_PATH;
if (!dbPath) {
	throw new Error('DATABASE_PATH environment variable is required');
}
export const sql = new SQL(dbPath, { adapter: 'sqlite' });
