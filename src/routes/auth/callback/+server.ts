import { setTokens } from '$lib/auth.js';
import { redirect } from '@sveltejs/kit';

export const GET = async (event) => {
	const code = event.url.searchParams.get('code') || '';

	const tokenResponse = await fetch('https://discord.com/api/oauth2/token', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded'
		},
		body: new URLSearchParams({
			client_id: '1394624532446449674',
			client_secret: 'ggi8Y-cXeJEjMaqBhrhG9oymfciDg-b2', // Replace with your actual client secret
			code,
			grant_type: 'authorization_code',
			redirect_uri: 'http://localhost:3000/auth/callback',
			scope: 'identify email'
		}).toString()
	});

	if (!tokenResponse.ok) {
		return Response.json({
			status: tokenResponse.status,
			body: {
				error: 'Failed to exchange code for token'
			}
		});
	}

	const tokenData = await tokenResponse.json();

	setTokens(event, tokenData.access_token, tokenData.refresh_token);

	return redirect(302, `/`);
};
