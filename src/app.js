import GitHubSDK from './GitHubSDK.js';
const token = process.env.TOKEN;
const user = 'ArturDevCraft';
const github = new GitHubSDK(user, token);

document.addEventListener('DOMContentLoaded', init);
function init() {
	getUser();
	getRepositories();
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

function getRepositories() {
	github.getUserRepositories(user).then((data) => {
		appendRepositoryList(data);
	});
}

function appendRepositoryList(data) {
	const repoListParent = document.querySelector('.repo-list');
	const repoListItem = repoListParent.querySelector(
		'.repo-list__item--prototype'
	);

	data.forEach((repo) => {
		const newRepoListItem = repoListItem.cloneNode(true);
		repoListParent.appendChild(newRepoListItem);
		newRepoListItem.classList.remove('repo-list__item--prototype');

		const link = newRepoListItem.querySelector('.repo-list__link');
		const repoName = newRepoListItem.querySelector('.repo-list__name');
		const repoDescription = newRepoListItem.querySelector(
			'.repo-list__description'
		);

		link.href = repo.html_url;
		repoName.innerText = repo.name;
		repoDescription.innerText = repo.description;
	});
}
