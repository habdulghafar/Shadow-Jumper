function login() {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username && password) {
    localStorage.setItem("user", username);
    document.getElementById("login-screen").style.display = "none";
    document.getElementById("game-screen").style.display = "block";
    startGame();
  } else {
    alert("Please enter username and password.");
  }
}