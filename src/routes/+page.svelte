<script lang="ts">
	import type { PageData } from './$types';

	let {
		data
	}: {
		data: PageData;
	} = $props();

	let client_id = '1394624532446449674';
	let redirect_uri = 'http://localhost:3000/auth/callback';
	let scope = 'identify email';
</script>

<a
	href="https://discord.com/oauth2/authorize?client_id={client_id}&response_type=code&redirect_uri={redirect_uri}&scope={scope}"
	>Log in with Discord</a
>
<a href="/auth/logout">Log out</a>
<a href="/protected">Go to Protected Page</a>
<p>Make sure to log in first!</p>
{#if data.authenticated}
	<p>Welcome, {data.user?.name} / {data.user?.email}!</p>
	<p>Your Discord ID is {data.user?.id}.</p>
{:else}
	<p>You are not logged in.</p>
{/if}
