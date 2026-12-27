let axtaris = "";
let kateqoriya = "";
let reytinq = 0;
let sira = "";

function goster() {
  let siyahi = [];

  for (let i = 0; i < mehsullar.length; i++) {
    let ad = mehsullar[i].brand + " " + mehsullar[i].model;
    let uygun = true;

    if (ad.toLowerCase().includes(axtaris.toLowerCase()) == false) {
      uygun = false;
    }
    if (kateqoriya != "" && mehsullar[i].category != kateqoriya) {
      uygun = false;
    }
    if (reytinq != 0 && mehsullar[i].rating != reytinq) {
      uygun = false;
    }
    if (uygun) {
      siyahi.push(mehsullar[i]);
    }
  }

  for (let i = 0; i < siyahi.length; i++) {
    for (let j = i + 1; j < siyahi.length; j++) {
      let deyis = false;

      if (sira == "ucuz" && siyahi[i].price > siyahi[j].price) {
        deyis = true;
      }
      if (sira == "baha" && siyahi[i].price < siyahi[j].price) {
        deyis = true;
      }
      if (deyis == true) {
        let kohne = siyahi[i];
        siyahi[i] = siyahi[j];
        siyahi[j] = kohne;
      }
    }
  }

  let yazi = "";

  for (let i = 0; i < siyahi.length; i++) {
    yazi = yazi + `
      <div class="col">
        <div class="card">
          <a href="product.html" class="shoplink">
            <img src="${siyahi[i].image}" class="card-img-top" alt="${siyahi[i].model}">
          </a>
          <div class="card-body">
            <h5 class="card-title">${siyahi[i].brand} ${siyahi[i].model}</h5>
            <p class="card-text qiymet">${siyahi[i].price} AZN</p>
            <div class="ulduz">${ulduzlar(siyahi[i].rating)}</div>
            <button type="button" class="btn-solid theme-primary blackbutton">Səbətə at</button>
          </div>
        </div>
      </div>
    `;
  }

  if (siyahi.length == 0) {
    yazi = "<p>Məhsul tapılmadı</p>";
  }

  document.getElementById("shoplist").innerHTML = yazi;

  let linkler = document.querySelectorAll(".shoplink");
  let duymeler = document.querySelectorAll(".shoplist .blackbutton");

  for (let i = 0; i < siyahi.length; i++) {
    linkler[i].addEventListener("click", () => {
      localStorage.setItem("secilen", siyahi[i].id);
    });
    duymeler[i].addEventListener("click", () => {
      sebeteat(siyahi[i].id);
    });
  }
}

let kateqoriyalar = [];

for (let i = 0; i < mehsullar.length; i++) {
  if (kateqoriyalar.includes(mehsullar[i].category) == false) {
    kateqoriyalar.push(mehsullar[i].category);
  }
}

for (let i = 0; i < kateqoriyalar.length; i++) {
  document.getElementById("kateqoriyalar").innerHTML += `<button type="button" class="list-group-item list-group-item-action">${kateqoriyalar[i]}</button>`;
}

let filterler = document.querySelectorAll("#kateqoriyalar .list-group-item");

for (let i = 0; i < filterler.length; i++) {
  filterler[i].addEventListener("click", () => {
    kateqoriya = kateqoriyalar[i];
    goster();
  });
}

let reytinqler = document.querySelectorAll("#reytinqler .list-group-item");

for (let i = 0; i < reytinqler.length; i++) {
  reytinqler[i].addEventListener("click", () => {
    reytinq = 5 - i;
    goster();
  });
}

document.getElementById("shopsearch").addEventListener("input", () => {
  axtaris = document.getElementById("shopsearch").value;
  goster();
});

document.getElementById("sirala").addEventListener("change", () => {
  sira = document.getElementById("sirala").value;
  goster();
});

document.getElementById("hamisi").addEventListener("click", () => {
  axtaris = "";
  kateqoriya = "";
  reytinq = 0;
  sira = "";
  document.getElementById("shopsearch").value = "";
  document.getElementById("sirala").value = "";
  goster();
});

if (localStorage.getItem("axtaris")) {
  axtaris = localStorage.getItem("axtaris");
  document.getElementById("shopsearch").value = axtaris;
  localStorage.removeItem("axtaris");
}

goster();
