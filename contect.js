document.getElementById("sendbutton").addEventListener("click", () => {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let phone = document.getElementById("phone").value;
  let mesaj = document.getElementById("mesaj").value;
  let error = document.getElementById("error");

  if (name == "" || email == "" || phone == "" || mesaj == "") {
    error.innerText = "Bütün xanaları doldur";
  } else if (email.includes("@") == false) {
    error.innerText = "Email səhvdir";
  } else {
    let mesajlar = [];

    if (localStorage.getItem("mesajlar")) {
      mesajlar = JSON.parse(localStorage.getItem("mesajlar"));
    }

    mesajlar.push({ name: name, email: email, phone: phone, mesaj: mesaj });
    localStorage.setItem("mesajlar", JSON.stringify(mesajlar));
    alert("Mesajın qəbul olundu");
    window.location.href = "contect.html";
  }
});
