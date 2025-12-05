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
		expect(data.login).toBe(nick);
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
