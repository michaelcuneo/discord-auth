<script>
	import { onMount } from 'svelte';
	import { page } from '$app/state';

	onMount(() => {
		console.log('Protected page mounted', page);
	});
</script>

<h1>Protected Page</h1>
