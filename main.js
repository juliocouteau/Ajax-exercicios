document.addEventListener('DOMContentLoaded', function() {
    // Seu nome de usuário do GitHub
    const githubUsername = 'juliocouteau';
    const apiEndpoint = `https://api.github.com/users/${githubUsername}`;

    // Selecionando os elementos do DOM pelos IDs que criamos
    const nameElement = document.getElementById('name');
    const usernameElement = document.getElementById('username');
    const avatarElement = document.getElementById('avatar');
    const reposElement = document.getElementById('repos');
    const followersElement = document.getElementById('followers');
    const followingElement = document.getElementById('following');
    const linkElement = document.getElementById('link');

    // Função assíncrona para buscar os dados
    async function getGithubProfile() {
        try {
            // Faz a requisição para a API do GitHub
            const response = await fetch(apiEndpoint);

            // Verifica se a resposta foi bem-sucedida
            if (!response.ok) {
                throw new Error(`Erro na requisição: ${response.status} - Usuário não encontrado ou erro na API.`);
            }

            // Converte a resposta para JSON
            const data = await response.json();

            // Preenche os elementos HTML com os dados recebidos
            nameElement.innerText = data.name || 'Nome não disponível';
            usernameElement.innerText = `@${data.login}`;
            avatarElement.src = data.avatar_url;
            reposElement.innerText = data.public_repos;
            followersElement.innerText = data.followers;
            followingElement.innerText = data.following;
            linkElement.href = data.html_url;

        } catch (error) {
            // Tratamento de erro
            console.error('Erro ao buscar dados do GitHub:', error);
            nameElement.innerText = 'Erro ao carregar dados.';
            usernameElement.innerText = '';
        }
    }

    // Chama a função quando a página carrega
    getGithubProfile();
});