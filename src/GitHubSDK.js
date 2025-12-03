export default class GitHubSDK {
	constructor(username, token) {
		this.TOKEN = token;
		this.username = username;
	}
	getUser(nick) {
		const url = `https://api.github.com/users/${nick}`;
		const promise = fetch(url, {
			method: 'GET',
			credentials: 'same-origin',
			redirect: 'follow',
			headers: {
				Accept: 'application/vnd.github+json',
				Authorization: `token ${this.TOKEN}`,
				// 'X-GitHub-Api-Version': '2022-11-28'
			},
		});
		return promise.then((resp) => resp.json());
	}
}
