
const usernameInput = document.getElementById("username");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");

const profile = document.getElementById("profile");
const avatar = document.getElementById("avatar");
const name = document.getElementById("name");
const usernameText = document.getElementById("usernameText");
const bio = document.getElementById("bio");

const followers = document.getElementById("followers");
const following = document.getElementById("following");
const repos = document.getElementById("repos");
const profileLink = document.getElementById("profileLink");

const repoContainer = document.getElementById("repositories");


function getErrorMessage(response) {

    if (response.status === 404) {
        return "GitHub user not found. Check the username.";
    }

    if (response.status === 403 || response.status === 429) {
        return "GitHub API rate limit reached. Please try again later.";
    }

    return "Something went wrong. Please try again.";

}


searchBtn.addEventListener("click", async function () {

    const username = usernameInput.value.trim();

    // Validate empty input

    if (username === "") {
        message.textContent = "Please enter a GitHub username.";
        profile.hidden = true;
        repoContainer.innerHTML = "";
        return;
    }

    // Show loading state

    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";
    message.textContent = "Fetching GitHub profile...";
    profile.hidden = true;
    repoContainer.innerHTML = "";

    try {

        // Fetch profile data

        const response = await fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}`
        );

        if (!response.ok) {
            throw new Error(getErrorMessage(response));
        }

        const userData = await response.json();

        // Display profile

        avatar.src = userData.avatar_url;
        avatar.alt = `${userData.login}'s profile picture`;

        name.textContent = userData.name || userData.login;
        usernameText.textContent = "@" + userData.login;
        bio.textContent = userData.bio || "No bio available.";

        followers.textContent = userData.followers;
        following.textContent = userData.following;
        repos.textContent = userData.public_repos;

        profileLink.href = userData.html_url;

        profile.hidden = false;
        message.textContent = "";

        // Fetch repositories

        await loadRepositories(userData.login);

    } catch (error) {

        message.textContent =
            error instanceof TypeError
                ? "Network error. Check your internet connection."
                : error.message;

        profile.hidden = true;
        repoContainer.innerHTML = "";

    } finally {

        // Restore button after request

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }

});
