let indikiuser = localStorage.getItem("indikiuser");
let index = -1;

for (let i = 0; i < users.length; i++) {
  if (users[i].username == indikiuser) {
    index = i;
  }
}

function goster() {
  document.getElementById("cardname").innerText = users[index].name + " " + users[index].surname;
  document.getElementById("cardusername").innerText = "@" + users[index].username;
  document.getElementById("indikiname").innerText = users[index].username;
  document.getElementById("name").value = users[index].name;
  document.getElementById("surname").value = users[index].surname;
  document.getElementById("email").value = users[index].email;
  document.getElementById("username").value = users[index].username;
}

if (index == -1) {
  window.location.href = "login.html";
} else {
  goster();
}

document.getElementById("savebutton").addEventListener("click", () => {
  let name = document.getElementById("name").value;
  let surname = document.getElementById("surname").value;
  let email = document.getElementById("email").value;
  let username = document.getElementById("username").value;
  let message = document.getElementById("message");
  let exists = false;

  for (let i = 0; i < users.length; i++) {
    if (users[i].username == username && i != index) {
      exists = true;
    }
  }

  if (name == "" || surname == "" || email == "" || username == "") {
    message.innerText = "Bütün xanaları doldur";
  } else if (email.includes("@") == false) {
    message.innerText = "Email səhvdir";
  } else if (exists) {
    message.innerText = "Bu istifadəçi adı artıq var";
  } else {
    users[index].name = name;
    users[index].surname = surname;
    users[index].email = email;
    users[index].username = username;

    for (let i = 0; i < elaveler.length; i++) {
      if (elaveler[i].owner == indikiuser) {
        elaveler[i].owner = username;
      }
    }

    indikiuser = username;
    localStorage.setItem("elaveler", JSON.stringify(elaveler));
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("indikiuser", username);
    goster();
    message.innerText = "Yadda saxlanıldı!";
  }
});
