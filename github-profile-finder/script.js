
const usernameInput = document.getElementById("username");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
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


// Handle API errors

function getErrorMessage(response) {

    if (response.status === 404) {
        return "GitHub user not found. Check the username.";
    }

    if (response.status === 403 || response.status === 429) {
        return "GitHub API rate limit reached. Try again later.";
    }

    return "Something went wrong. Please try again.";

}


// Clear previous results

function clearResults() {

    profile.hidden = true;
    repoContainer.innerHTML = "";
    message.textContent = "";

    avatar.src = "";
    name.textContent = "";
    usernameText.textContent = "";
    bio.textContent = "";

    followers.textContent = "0";
    following.textContent = "0";
    repos.textContent = "0";

    profileLink.href = "#";

}


// Main search function

async function searchUser() {

    const username = usernameInput.value.trim();

    if (username === "") {
        clearResults();
        message.textContent = "Please enter a GitHub username.";
        return;
    }

    clearResults();

    searchBtn.disabled = true;
    searchBtn.textContent = "Searching...";

    message.textContent = "Fetching GitHub profile...";

    try {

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

        // Display repositories

        await loadRepositories(userData.login);

    } catch (error) {

        message.textContent =
            error instanceof TypeError
                ? "Network error. Check your internet connection."
                : error.message;

        profile.hidden = true;
        repoContainer.innerHTML = "";

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }

}


// Search button click

searchBtn.addEventListener("click", searchUser);


// Search when Enter is pressed

usernameInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        searchUser();
    }

});


// Clear button click

clearBtn.addEventListener("click", function() {

    usernameInput.value = "";

    clearResults();

    usernameInput.focus();

});
