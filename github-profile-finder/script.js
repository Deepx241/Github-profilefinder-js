const usernameInput = document.getElementById("username");
const searchBtn = document.getElementById("searchBtn");
const message = document.getElementById("message");


searchBtn.addEventListener("click", function () {

    const username = usernameInput.value;

    console.log(username);

});
