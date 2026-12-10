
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


searchBtn.addEventListener("click", async function () {

    const username = usernameInput.value.trim();

    if (username === "") {
        message.textContent = "Please enter a GitHub username.";
        profile.hidden = true;
        document.getElementById("repositories").innerHTML = "";
        return;
    }

    message.textContent = "Searching...";
    profile.hidden = true;

    try {

        const response = await fetch(
            `https://api.github.com/users/${username}`
        );

        if (!response.ok) {
            throw new Error("GitHub user not found!");
        }

        const userData = await response.json();

        // Display profile information

        avatar.src = userData.avatar_url;
        name.textContent = userData.name || userData.login;
        usernameText.textContent = "@" + userData.login;
        bio.textContent = userData.bio || "No bio available.";

        followers.textContent = userData.followers;
        following.textContent = userData.following;
        repos.textContent = userData.public_repos;

        profileLink.href = userData.html_url;

        profile.hidden = false;
        message.textContent = "";

        // Load repositories for this user

        loadRepositories(username);

    } catch (error) {

        message.textContent = error.message;
        profile.hidden = true;
        document.getElementById("repositories").innerHTML = "";

    }

});
