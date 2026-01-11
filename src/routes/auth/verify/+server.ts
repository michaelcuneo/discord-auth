export const GET = async (event) => {
	const tokenData = event.url.searchParams.get('tokenData') || '';

	// Fetch user information using the access token
	const userResponse = await fetch('https://discord.com/api/users/@me', {
		headers: {
			Authorization: `Bearer ${tokenData}`
		}
	});

	if (!userResponse.ok) {
		return Response.json({
			status: userResponse.status,
			body: {
				error: 'Failed to fetch user information'
			}
		});
	}

	const userData = await userResponse.json();
	console.log('User data:', userData);

	return Response.json({
		status: 200,
		body: {
			user: {
				/*
          id: userData.id,
          username: userData.username,
          discriminator: userData.discriminator,
          avatar: userData.avatar
        */
			}
		}
	});
};
