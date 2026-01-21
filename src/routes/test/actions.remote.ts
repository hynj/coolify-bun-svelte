import { command } from '$app/server';
import { sql } from '$lib/server/db';

export const addEntry = command('unchecked', async (message: string) => {
	await sql`INSERT INTO test_entries (message) VALUES (${message})`;
	return { success: true };
});

export const clearEntries = command(async () => {
	await sql`DELETE FROM test_entries`;
	return { success: true };
});
