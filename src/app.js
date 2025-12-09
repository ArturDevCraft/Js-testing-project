import GitHubSDK from './GitHubSDK.js';
const token = process.env.TOKEN;
const user = 'ArturDevCraft';
const github = new GitHubSDK(user, token);

document.addEventListener('DOMContentLoaded', init);
function init() {
	getUser();
}

function getUser() {
	github.getUser(user).then((data) => {
		const login = data.login;
		const name = data.name;
		const bio = data.bio;
		const avatarUrl = data.avatar_url;
		appendUserData({ login, name, bio, avatarUrl });
	});
}

function appendUserData({ login, name, bio, avatarUrl }) {
	const img = document.querySelector('.github-profile__avatar');
	const title = document.querySelector('.github-profile__username');
	const profileBio = document.querySelector('.github-profile__bio');

	img.src = avatarUrl;
	title.innerText = `${name} (${login})`;
	profileBio.innerText = bio;
}
