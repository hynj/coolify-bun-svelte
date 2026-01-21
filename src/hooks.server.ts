import { migrate } from '$lib/server/db/migrate';

export async function init() {
	await migrate();
}
