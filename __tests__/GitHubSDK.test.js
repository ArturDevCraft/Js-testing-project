import GitHubSDK from '../src/GitHubSDK';
const token = process.env.TOKEN;
const user = 'ArturDevCraft';

it('test token', () => {
	const sdk = new GitHubSDK(user, token);
	expect(sdk.TOKEN).toBeDefined();
});

it('Get user bio', () => {
	const sdk = new GitHubSDK(user, token);
	const nick = 'ArturDevCraft';
	const promise = sdk.getUserInfo(nick);
	expect.assertions(1);
	return promise.then((data) => {
		expect(data.username).toBe(nick);
	});
});
