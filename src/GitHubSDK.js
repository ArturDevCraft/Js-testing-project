export default class GitHubSDK {
	constructor(username, token) {
		this.TOKEN = token;
		this.username = username;
		this.url = 'https://api.github.com';
	}
	getUser(nick) {
		const endpoint = '/users';
		const options = `/${nick}`;
		const link = this.url + endpoint + options;

		return this.query('GET', link);
	}

	getUserRepositories(username) {
		const endpoint = `/users/${username}/repos`;
		const link = this.url + endpoint;
		return this.query('GET', link);
	}

	query(method, url, data = null) {
		let body;
		if (data) {
			body = JSON.stringify(data);
		}
		const options = {
			method,
			body,
			headers: {
				Accept: 'application/vnd.github+json',
				Authorization: `token ${this.TOKEN}`,
			},
		};

		return fetch(url, options).then((resp) => {
			if (!resp.ok) {
				throw new Error('Error: ' + resp.status);
			}
			return resp.json();
		});
	}
}
