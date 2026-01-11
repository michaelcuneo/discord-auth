import { type Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	// Check if the response is a callback
	if (event.url.pathname === '/auth/callback') {
		return await resolve(event);
	}

	const accessToken = event.cookies.get('access_token');
	if (accessToken) {
		// const refreshToken = event.cookies.get('refresh_token');
		if (!event.locals.session) {
			const verified = await fetch('https://discord.com/api/users/@me', {
				headers: {
					Authorization: `Bearer ${accessToken}`
				}
			});

			if (verified.ok) {
				const userData = await verified.json();
				event.locals.session = {
					user: {
						id: userData.id,
						name: userData.username,
						email: userData.email
					}
				};
			}
		} else {
			event.locals.session = undefined;
		}
	}

	return await resolve(event);
};
