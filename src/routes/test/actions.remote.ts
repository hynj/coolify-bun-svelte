import { sql } from '$lib/server/db';

export async function addEntry(message: string) {
	await sql`INSERT INTO test_entries (message) VALUES (${message})`;
	return { success: true };
}

export async function clearEntries() {
	await sql`DELETE FROM test_entries`;
	return { success: true };
}
