<script lang="ts">
	import { addEntry, clearEntries } from './actions.remote';
	import { invalidateAll } from '$app/navigation';

	let { data } = $props();
	let message = $state('');
	let loading = $state(false);

	async function handleSubmit(e: Event) {
		e.preventDefault();
		if (!message.trim()) return;

		loading = true;
		await addEntry(message);
		message = '';
		await invalidateAll();
		loading = false;
	}

	async function handleClear() {
		loading = true;
		await clearEntries();
		await invalidateAll();
		loading = false;
	}
</script>

<div class="p-8 max-w-2xl mx-auto">
	<h1 class="text-2xl font-bold mb-4">SQLite Test</h1>

	<form onsubmit={handleSubmit} class="mb-6 flex gap-2">
		<input
			type="text"
			bind:value={message}
			placeholder="Enter a message..."
			class="flex-1 px-3 py-2 border rounded"
			disabled={loading}
		/>
		<button
			type="submit"
			class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
			disabled={loading}
		>
			Add
		</button>
		<button
			type="button"
			onclick={handleClear}
			class="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50"
			disabled={loading}
		>
			Clear
		</button>
	</form>

	<div class="space-y-2">
		{#if data.entries.length === 0}
			<p class="text-gray-500">No entries yet. Add one above.</p>
		{:else}
			{#each data.entries as entry}
				<div class="p-3 bg-gray-100 rounded">
					<p class="font-medium">{entry.message}</p>
					<p class="text-sm text-gray-500">ID: {entry.id} | {entry.created_at}</p>
				</div>
			{/each}
		{/if}
	</div>

	<div class="mt-8 p-4 bg-green-50 border border-green-200 rounded">
		<p class="text-green-800">
			SQLite is working. Database entries: {data.entries.length}
		</p>
	</div>
</div>
