import GitHubSDK from '../src/GitHubSDK';
const token = process.env.TOKEN;
const user = 'ArturDevCraft';

it('test token', () => {
	const sdk = new GitHubSDK(user, token);
	expect(sdk.TOKEN).toBeDefined();
});

describe('User', () => {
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
					created_at: expect.any(String),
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
});

describe('Repository', () => {
	it('Get repositories list for user', () => {
		const sdk = new GitHubSDK(user, token);
		const nick = 'ArturDevCraft';
		const promise = sdk.getUserRepositories(nick);
		expect.assertions(1);

		return promise.then((data) => {
			expect(data).toEqual(
				expect.arrayOf(
					expect.objectContaining({
						id: expect.any(Number),
						name: expect.any(String),
						owner: expect.objectContaining({ login: nick }),
						html_url: expect.any(String),
						created_at: expect.any(String),
					})
				)
			);
		});
	});

	it('Get repository', () => {
		const sdk = new GitHubSDK(user, token);
		const link = 'https://github.com/ArturDevCraft/practice-js-testing.git';
		const promise = sdk.getRepository(link);
		expect.assertions(1);

		return promise.then((data) => {
			expect(data).toEqual(
				expect.objectContaining({
					id: expect.any(Number),
					name: expect.any(String),
					owner: expect.objectContaining({ login: expect.any(String) }),
					html_url: expect.any(String),
					created_at: expect.any(String),
				})
			);
		});
	});

	it("Error when repository doesn't exist", () => {
		const sdk = new GitHubSDK(user, token);
		const link = 'https://github.com/ArturDevCraft/savdfvdmklfdvlkmfdmkfv.git';
		const promise = sdk.getRepository(link);
		expect.assertions(1);

		return promise.catch((err) => {
			expect(err.message).toBe('Error: 404');
		});
	});

	it('Error when link incorrect', () => {
		const sdk = new GitHubSDK(user, token);
		const link = 'sdfsdf';
		const promise = sdk.getRepository(link);
		expect.assertions(1);

		return promise.catch((err) => {
			expect(err.message).toBe('Invalid repository link!');
		});
	});
});

describe('Invitation', () => {
	it('Send invitation', () => {
		const sdk = new GitHubSDK(user, token);
		const repository = 'practice-js-testing';
		const guest = 'arturczerwaik-sudo';
		const promise = sdk.sendInvitation(repository, guest);
		expect.assertions(2);

		return promise.then((data) => {
			try {
				//if invitation doesn't existed before
				expect(data).toEqual(
					expect.objectContaining({
						id: expect.any(Number),
						node_id: expect.any(String),
						repository: expect.objectContaining({ id: expect.any(Number) }),
					})
				);
			} catch (err) {
				//if invitation exists
				expect(data).toEqual(
					expect.objectContaining({
						status: 204,
					})
				);
			}
		});
	});

	it('Error when data incorrect', () => {
		const sdk = new GitHubSDK(user, token);
		const repository = 'fdvsvfvfdvdfsfv';
		const guest = 'arturczerwaik-sudo';
		const promise = sdk.sendInvitation(repository, guest);
		expect.assertions(1);

		return promise.catch((err) => {
			expect(err.message).toBe('Error: 404');
		});
	});

	it('Cancel an invitation', () => {
		const sdk = new GitHubSDK(user, token);
		const repository = 'practice-js-testing';
		const guest = 'arturczerwaik-sudo';
		const promise = sdk.cancelInvitation(repository, guest);
		expect.assertions(1);

		return promise.then((data) => {
			expect(data).toEqual(
				expect.objectContaining({
					status: 204,
				})
			);
		});
	});
});
