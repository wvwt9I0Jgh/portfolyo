const username = 'wvwt9I0Jgh';
const repoGrid = document.getElementById('repo-grid');
const repoCountEl = document.getElementById('repo-count');
const profileImg = document.getElementById('profile-img');


const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

window.addEventListener('mousemove', (e) => {
    const posX = e.clientX;
    const posY = e.clientY;

    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;


    cursorOutline.animate({
        left: `${posX}px`,
        top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
});


async function fetchRepos() {
    try {
        const userResponse = await fetch(`https://api.github.com/users/${username}`);
        const userData = await userResponse.json();


        if (userData.avatar_url) {
            profileImg.src = userData.avatar_url;
        }
        if (userData.public_repos) {
            repoCountEl.innerText = userData.public_repos;
        }

        const repoResponse = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`);
        const repos = await repoResponse.json();

        repoGrid.innerHTML = '';

        repos.forEach(repo => {
            if (!repo.fork) {
                createRepoCard(repo);
            }
        });

    } catch (error) {
        console.error('Error fetching data:', error);
        repoGrid.innerHTML = '<p>Repolar yüklenirken bir hata oluştu.</p>';
    }
}

function createRepoCard(repo) {
    const card = document.createElement('a');
    card.classList.add('repo-card');
    card.href = repo.html_url;
    card.target = '_blank';

    const language = repo.language || 'Çeşitli';
    const description = repo.description || 'Açıklama yok.';


    const langColor = getLangColor(language);

    card.innerHTML = `
        <div class="repo-name">${repo.name}</div>
        <p class="repo-desc">${description}</p>
        <div class="repo-footer">
            <div class="repo-lang">
                <span class="lang-circle" style="background-color: ${langColor}"></span>
                <span>${language}</span>
            </div>
            <div class="repo-stats">
                <div class="repo-stat" title="Stars">
                    <i class="fas fa-star"></i>
                    <span>${repo.stargazers_count}</span>
                </div>
                <div class="repo-stat" title="Forks">
                    <i class="fas fa-code-branch"></i>
                    <span>${repo.forks_count}</span>
                </div>
            </div>
        </div>
    `;

    repoGrid.appendChild(card);
}

function getLangColor(lang) {
    const colors = {
        'JavaScript': '#f1e05a',
        'HTML': '#e34c26',
        'CSS': '#563d7c',
        'Python': '#3572A5',
        'Java': '#b07219',
        'TypeScript': '#2b7489',
        'C#': '#178600'
    };
    return colors[lang] || '#ccc';
}

fetchRepos();
