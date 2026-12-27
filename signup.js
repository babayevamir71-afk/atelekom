let inputlar = document.querySelectorAll(".signup-form .form-control");
let duz = document.querySelectorAll(".signup-form .bi-check-lg");
let sehv = document.querySelectorAll(".signup-form .bi-exclamation-circle");
let ela = document.querySelectorAll(".signup-form .valid-feedback");

function yoxla(i) {
  let yazi = inputlar[i].value;
  let dogru = true;

  if (yazi == "") {
    dogru = false;
  }
  if (inputlar[i].id == "email" && yazi.includes("@") == false) {
    dogru = false;
  }

  if (dogru == false) {
    inputlar[i].style.borderColor = "rgb(224, 62, 62)";
    duz[i].style.display = "none";
    sehv[i].style.display = "block";
    ela[i].style.visibility = "hidden";
  } else {
    inputlar[i].style.borderColor = "rgb(25, 135, 84)";
    duz[i].style.display = "block";
    sehv[i].style.display = "none";
    ela[i].style.visibility = "visible";
  }
}

for (let i = 0; i < inputlar.length; i++) {
  inputlar[i].addEventListener("input", () => {
    yoxla(i);
  });
}

document.getElementById("signupbutton").addEventListener("click", () => {
  let name = document.getElementById("name").value;
  let surname = document.getElementById("surname").value;
  let email = document.getElementById("email").value;
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;
  let error = document.getElementById("error");
  let exists = false;

  for (let i = 0; i < inputlar.length; i++) {
    yoxla(i);
  }

  for (let i = 0; i < users.length; i++) {
    if (users[i].username == username) {
      exists = true;
    }
  }

  if (name == "" || surname == "" || email == "" || username == "" || password == "") {
    error.innerText = "Bütün xanaları doldur";
  } else if (email.includes("@") == false) {
    error.innerText = "Email səhvdir";
  } else if (exists) {
    error.innerText = "Bu istifadəçi adı artıq var";
  } else {
    let user = {
      name: name,
      surname: surname,
      email: email,
      username: username,
      password: password
    };

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    window.location.href = "login.html";
  }
});
