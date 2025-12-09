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

	getRepository(link) {
		const endpoints = this.getEndpointsFromUrl(link);
		if (endpoints.length !== 2) {
			// throw new Error('Invalid repository link!');
			return new Promise((resolve, reject) => {
				const err = new Error('Invalid repository link!');
				reject(err);
			});
		}
		const url = `${this.url}/repos/${endpoints[0]}/${endpoints[1]}`;
		return this.query('GET', url);
	}

	getEndpointsFromUrl(url) {
		const regex = /^(https?:\/\/)|(www\.)|(github\.com)|(\.git)/gi;
		let trimmedUrl = url.replace(regex, '').trim();
		const arr = trimmedUrl.split('/');
		if (arr[0] === '') {
			arr.shift();
		}
		return arr;
	}

	sendInvitation(repository, user) {
		const body = { permission: 'pull' };
		const url = `${this.url}/repos/${this.username}/${repository}/collaborators/${user}`;
		return this.query('PUT', url, body);
	}

	cancelInvitation(repository, user) {
		const url = `${this.url}/repos/${this.username}/${repository}/collaborators/${user}`;
		return this.query('DELETE', url);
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

			if (resp.status === 204) {
				return resp;
			}
			return resp.json();
		});
	}
}
