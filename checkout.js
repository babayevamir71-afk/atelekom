if (localStorage.getItem("indikiuser") == null) {
  window.location.href = "login.html";
} else if (sebet.length == 0) {
  window.location.href = "cart.html";
}

document.getElementById("subtotal").innerText = toplam() + " AZN";
document.getElementById("alltotal").innerText = toplam() + " AZN";

document.getElementById("orderbutton").addEventListener("click", () => {
  let inputlar = document.querySelectorAll(".checkout .form-control");
  let email = document.getElementById("email").value;
  let card = document.getElementById("card").value;
  let month = document.getElementById("month").value;
  let year = document.getElementById("year").value;
  let code = document.getElementById("code").value;
  let error = document.getElementById("error");
  let bos = false;

  for (let i = 0; i < inputlar.length; i++) {
    if (inputlar[i].value == "") {
      bos = true;
    }
  }

  if (bos) {
    error.innerText = "Bütün xanaları doldur";
  } else if (email.includes("@") == false) {
    error.innerText = "Email səhvdir";
  } else if (card.length != 16) {
    error.innerText = "Kart nömrəsi 16 rəqəm olmalıdır";
  } else if (month < 1 || month > 12 || year.length != 2) {
    error.innerText = "Kartın tarixi səhvdir";
  } else if (code.length != 3) {
    error.innerText = "CVV 3 rəqəm olmalıdır";
  } else if (document.getElementById("terms").checked == false) {
    error.innerText = "Şərtləri qəbul et";
  } else {
    localStorage.removeItem("sebet");
    alert("Sifariş qəbul olundu");
    window.location.href = "index.html";
  }
});
