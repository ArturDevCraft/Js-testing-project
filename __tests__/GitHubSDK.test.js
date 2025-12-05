import GitHubSDK from '../src/GitHubSDK';
const token = process.env.TOKEN;
const user = 'ArturDevCraft';

it('test token', () => {
	const sdk = new GitHubSDK(user, token);
	expect(sdk.TOKEN).toBeDefined();
});

it('Get user', () => {
	const sdk = new GitHubSDK(user, token);
	const nick = 'ArturDevCraft';
	const promise = sdk.getUser(nick);
	expect.assertions(1);

	return promise.then((data) => {
		expect(data).toEqual(
			expect.objectContaining({
				id: expect.any(Number),
				login: nick,
				created_at: expect.any(Date),
			})
		);
	});
});

it("Error when user doesn't exist", () => {
	const sdk = new GitHubSDK(user, token);
	const nick = 'zxczxcdsclmkmkcdskldccdskl';
	const promise = sdk.getUser(nick);
	expect.assertions(1);

	return promise.catch((err) => {
		expect(err.message).toBe('Error: 404');
	});
});
