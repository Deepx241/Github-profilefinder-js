
async function loadRepositories(username) {

    const repoContainer = document.getElementById("repositories");

    repoContainer.innerHTML = "";
    repoContainer.textContent = "Loading repositories...";

    try {

        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`
        );

        if (!response.ok) {

            if (response.status === 403 || response.status === 429) {
                throw new Error("Repository API rate limit reached. Try again later.");
            }

            throw new Error("Unable to load repositories.");

        }

        const repositories = await response.json();

        repoContainer.innerHTML = "";

        if (repositories.length === 0) {
            repoContainer.textContent = "No public repositories found.";
            return;
        }

        repositories.forEach(function (repo) {

            const repoCard = document.createElement("div");
            repoCard.classList.add("repo-card");

            const repoName = document.createElement("h3");
            repoName.textContent = repo.name;

            const description = document.createElement("p");
            description.textContent =
                repo.description || "No description available.";

            const language = document.createElement("p");
            language.textContent =
                "Language: " + (repo.language || "Not specified");

            const stars = document.createElement("p");
            stars.textContent = "⭐ " + repo.stargazers_count;

            const repoLink = document.createElement("a");
            repoLink.textContent = "View Repository";
            repoLink.href = repo.html_url;
            repoLink.target = "_blank";
            repoLink.rel = "noopener noreferrer";

            repoCard.appendChild(repoName);
            repoCard.appendChild(description);
            repoCard.appendChild(language);
            repoCard.appendChild(stars);
            repoCard.appendChild(repoLink);

            repoContainer.appendChild(repoCard);

        });

    } catch (error) {

        repoContainer.textContent =
            error instanceof TypeError
                ? "Network error while loading repositories."
                : error.message;

    }

}
