document.getElementById("loginbutton").addEventListener("click", () => {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let error = document.getElementById("error");
  let correct = false;

  for (let i = 0; i < users.length; i++) {
    if (users[i].username == username && users[i].password == password) {
      correct = true;
    }
  }

  if (correct) {
    localStorage.setItem("indikiuser", username);
    window.location.href = "index.html";
  } else {
    error.innerText = "İstifadəçi adı və ya şifrə səhvdir";
  }
});
