import { clearTokens } from '$lib/auth.js';
import { redirect } from '@sveltejs/kit';

export const GET = async (event) => {
	clearTokens(event);

	return redirect(302, `/`);
};
