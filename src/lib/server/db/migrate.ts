import { sql } from './index';
import { readdirSync, readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const MIGRATIONS_DIR = join(__dirname, 'migrations');

export async function migrate() {
	// Create migrations table if it doesn't exist
	await sql`
		CREATE TABLE IF NOT EXISTS _migrations (
			id INTEGER PRIMARY KEY AUTOINCREMENT,
			name TEXT NOT NULL UNIQUE,
			applied_at TEXT DEFAULT CURRENT_TIMESTAMP
		)
	`;

	// Get applied migrations
	const rows = (await sql`SELECT name FROM _migrations`) as { name: string }[];
	const applied = new Set(rows.map((row) => row.name));

	// Get migration files
	const files = readdirSync(MIGRATIONS_DIR)
		.filter((f) => f.endsWith('.sql'))
		.sort();

	// Run pending migrations
	for (const file of files) {
		if (applied.has(file)) continue;

		const filePath = join(MIGRATIONS_DIR, file);
		const content = readFileSync(filePath, 'utf-8');

		console.log(`Running migration: ${file}`);

		// Execute each statement in the migration
		const statements = content
			.split(';')
			.map((s) => s.trim())
			.filter((s) => s.length > 0);

		for (const statement of statements) {
			await sql.unsafe(statement);
		}

		// Record migration
		await sql`INSERT INTO _migrations (name) VALUES (${file})`;
		console.log(`Completed: ${file}`);
	}
}
