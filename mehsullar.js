let mehsullar = [];

let elaveler = [];

if (localStorage.getItem("elaveler")) {
  elaveler = JSON.parse(localStorage.getItem("elaveler"));
}

for (let i = 0; i < elaveler.length; i++) {
  mehsullar.push(elaveler[i]);
}

let sebet = [];

if (localStorage.getItem("sebet")) {
  sebet = JSON.parse(localStorage.getItem("sebet"));
}

function mehsultap(id) {
  let tapilan = null;

  for (let i = 0; i < mehsullar.length; i++) {
    if (mehsullar[i].id == id) {
      tapilan = mehsullar[i];
    }
  }

  return tapilan;
}

let qalan = [];

for (let i = 0; i < sebet.length; i++) {
  if (mehsultap(sebet[i].id) != null) {
    qalan.push(sebet[i]);
  }
}

sebet = qalan;

function ulduzlar(say) {
  let yazi = "";

  if (say == 1) {
    yazi = `<i class="bi bi-star-fill"></i><i class="bi bi-star"></i><i class="bi bi-star"></i><i class="bi bi-star"></i><i class="bi bi-star"></i>`;
  }
  if (say == 2) {
    yazi = `<i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star"></i><i class="bi bi-star"></i><i class="bi bi-star"></i>`;
  }
  if (say == 3) {
    yazi = `<i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star"></i><i class="bi bi-star"></i>`;
  }
  if (say == 4) {
    yazi = `<i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star"></i>`;
  }
  if (say == 5) {
    yazi = `<i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i><i class="bi bi-star-fill"></i>`;
  }

  return yazi;
}

function sebeteat(id) {
  if (localStorage.getItem("indikiuser") == null) {
    window.location.href = "login.html";
  } else {
    let tapildi = false;

    for (let i = 0; i < sebet.length; i++) {
      if (sebet[i].id == id) {
        sebet[i].say = sebet[i].say + 1;
        tapildi = true;
      }
    }

    if (tapildi == false) {
      sebet.push({ id: id, say: 1 });
    }

    localStorage.setItem("sebet", JSON.stringify(sebet));
    alert("Məhsul səbətə atıldı");
  }
}

function toplam() {
  let cem = 0;

  for (let i = 0; i < sebet.length; i++) {
    let mehsul = mehsultap(sebet[i].id);
    cem = cem + mehsul.price * sebet[i].say;
  }

  return cem;
}
