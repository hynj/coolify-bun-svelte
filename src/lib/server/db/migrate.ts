import { sql } from './index';

const migrations: { name: string; sql: string }[] = [
	{
		name: '001_create_test_table',
		sql: `
			CREATE TABLE IF NOT EXISTS test_entries (
				id INTEGER PRIMARY KEY AUTOINCREMENT,
				message TEXT NOT NULL,
				created_at TEXT DEFAULT CURRENT_TIMESTAMP
			)
		`
	}
];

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

	// Run pending migrations
	for (const migration of migrations) {
		if (applied.has(migration.name)) continue;

		console.log(`Running migration: ${migration.name}`);

		// Execute each statement in the migration
		const statements = migration.sql
			.split(';')
			.map((s) => s.trim())
			.filter((s) => s.length > 0);

		for (const statement of statements) {
			await sql.unsafe(statement);
		}

		// Record migration
		await sql`INSERT INTO _migrations (name) VALUES (${migration.name})`;
		console.log(`Completed: ${migration.name}`);
	}
}
