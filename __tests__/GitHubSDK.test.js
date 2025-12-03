import GitHubSDK from '../src/GitHubSDK';
it('test token', () => {
	const sdk = new GitHubSDK();
	expect(sdk.TOKEN).toBeDefined();
});
