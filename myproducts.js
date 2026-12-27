let indikiuser = localStorage.getItem("indikiuser");

if (indikiuser == null) {
  window.location.href = "login.html";
}

function goster() {
  let menim = [];
  let yazi = "";

  for (let i = 0; i < elaveler.length; i++) {
    if (elaveler[i].owner == indikiuser) {
      menim.push(elaveler[i]);
    }
  }

  for (let i = 0; i < menim.length; i++) {
    yazi = yazi + `
      <tr>
        <td>${menim[i].id}</td>
        <td>${menim[i].brand}</td>
        <td>${menim[i].model}</td>
        <td>${menim[i].category}</td>
        <td><img src="${menim[i].image}" alt="${menim[i].model}"></td>
        <td>${menim[i].price} AZN</td>
        <td>${menim[i].rating}</td>
        <td>
          <a href="newproduct.html" class="btn-solid theme-primary yellowbutton deyis">Dəyiş</a>
          <button type="button" class="btn-solid theme-primary redbutton sil">Sil</button>
        </td>
      </tr>
    `;
  }

  if (menim.length == 0) {
    yazi = `<tr><td colspan="8">Hələ məhsul yoxdur</td></tr>`;
  }

  document.getElementById("mylist").innerHTML = yazi;

  let deyismek = document.querySelectorAll(".deyis");
  let silmek = document.querySelectorAll(".sil");

  for (let i = 0; i < menim.length; i++) {
    deyismek[i].addEventListener("click", () => {
      localStorage.setItem("deyisen", menim[i].id);
    });

    silmek[i].addEventListener("click", () => {
      let yenielaveler = [];
      let yenisebet = [];

      for (let j = 0; j < elaveler.length; j++) {
        if (elaveler[j].id != menim[i].id) {
          yenielaveler.push(elaveler[j]);
        }
      }

      for (let j = 0; j < sebet.length; j++) {
        if (sebet[j].id != menim[i].id) {
          yenisebet.push(sebet[j]);
        }
      }

      elaveler = yenielaveler;
      sebet = yenisebet;
      localStorage.setItem("elaveler", JSON.stringify(elaveler));
      localStorage.setItem("sebet", JSON.stringify(sebet));
      goster();
    });
  }
}

goster();

document.getElementById("newbutton").addEventListener("click", () => {
  localStorage.removeItem("deyisen");
});
