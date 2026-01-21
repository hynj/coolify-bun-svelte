import { migrate } from '$lib/server/db/migrate';
import { sql } from '$lib/server/db';

export async function load() {
	// Run migrations on load (idempotent)
	await migrate();

	// Fetch test entries
	const entries = (await sql`SELECT * FROM test_entries ORDER BY id DESC LIMIT 10`) as {
		id: number;
		message: string;
		created_at: string;
	}[];

	return { entries };
}
