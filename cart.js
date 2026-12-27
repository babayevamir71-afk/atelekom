if (localStorage.getItem("indikiuser") == null) {
  window.location.href = "login.html";
}

function goster() {
  let yazi = "";

  for (let i = 0; i < sebet.length; i++) {
    let mehsul = mehsultap(sebet[i].id);

    yazi = yazi + `
      <tr>
        <td><img src="${mehsul.image}" alt="${mehsul.model}"> ${mehsul.brand} ${mehsul.model}</td>
        <td>${mehsul.price} AZN</td>
        <td><input type="number" class="form-control say" min="1" value="${sebet[i].say}"></td>
        <td>${mehsul.price * sebet[i].say} AZN</td>
        <td><button type="button" class="btn-solid theme-primary redbutton sil">Sil</button></td>
      </tr>
    `;
  }

  if (sebet.length == 0) {
    yazi = `<tr><td colspan="5">Səbət boşdur</td></tr>`;
    document.getElementById("total").style.display = "none";
  }

  document.getElementById("cartlist").innerHTML = yazi;
  document.getElementById("subtotal").innerText = toplam() + " AZN";
  document.getElementById("alltotal").innerText = toplam() + " AZN";

  let saylar = document.querySelectorAll(".say");
  let silmek = document.querySelectorAll(".sil");

  for (let i = 0; i < sebet.length; i++) {
    saylar[i].addEventListener("change", () => {
      let say = Number(saylar[i].value);

      if (say >= 1 && say % 1 == 0) {
        sebet[i].say = say;
      }

      localStorage.setItem("sebet", JSON.stringify(sebet));
      goster();
    });

    silmek[i].addEventListener("click", () => {
      let yenisebet = [];

      for (let j = 0; j < sebet.length; j++) {
        if (j != i) {
          yenisebet.push(sebet[j]);
        }
      }

      sebet = yenisebet;
      localStorage.setItem("sebet", JSON.stringify(sebet));
      goster();
    });
  }
}

goster();
