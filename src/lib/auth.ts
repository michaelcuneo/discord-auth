import type { RequestEvent } from '@sveltejs/kit';

export function setTokens(event: RequestEvent, access: string, refresh: string) {
	event.cookies.set('refresh_token', refresh, {
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		maxAge: 34560000
	});
	event.cookies.set('access_token', access, {
		httpOnly: true,
		sameSite: 'lax',
		path: '/',
		maxAge: 34560000
	});
}

export function clearTokens(event: RequestEvent) {
	event.cookies.delete('refresh_token', {
		httpOnly: true,
		sameSite: 'lax',
		path: '/'
	});
	event.cookies.delete('access_token', {
		httpOnly: true,
		sameSite: 'lax',
		path: '/'
	});
}
