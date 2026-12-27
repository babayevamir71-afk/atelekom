let indikiuser = localStorage.getItem("indikiuser");
let index = -1;

if (indikiuser == null) {
  window.location.href = "login.html";
}

for (let i = 0; i < elaveler.length; i++) {
  if (elaveler[i].id == localStorage.getItem("deyisen") && elaveler[i].owner == indikiuser) {
    index = i;
  }
}

function sekilgoster() {
  let image = document.getElementById("image").value;

  if (image == "") {
    document.getElementById("preview").style.display = "none";
  } else {
    document.getElementById("preview").src = image;
    document.getElementById("preview").style.display = "block";
  }
}

if (index != -1) {
  document.getElementById("basliq").innerText = "Məhsulu dəyiş";
  document.getElementById("brand").value = elaveler[index].brand;
  document.getElementById("model").value = elaveler[index].model;
  document.getElementById("category").value = elaveler[index].category;
  document.getElementById("description").value = elaveler[index].description;
  document.getElementById("price").value = elaveler[index].price;
  document.getElementById("rating").value = elaveler[index].rating;
  document.getElementById("image").value = elaveler[index].image;
  sekilgoster();
}

document.getElementById("image").addEventListener("input", () => {
  sekilgoster();
});

document.getElementById("savebutton").addEventListener("click", () => {
  let brand = document.getElementById("brand").value;
  let model = document.getElementById("model").value;
  let category = document.getElementById("category").value;
  let description = document.getElementById("description").value;
  let price = Number(document.getElementById("price").value);
  let rating = Number(document.getElementById("rating").value);
  let image = document.getElementById("image").value;
  let error = document.getElementById("error");

  if (brand == "" || model == "" || category == "" || description == "" || image == "") {
    error.innerText = "Bütün xanaları doldur";
  } else if (price <= 0) {
    error.innerText = "Qiymət səhvdir";
  } else if (rating < 1 || rating > 5 || rating % 1 != 0) {
    error.innerText = "Reytinq 1 ilə 5 arasında olmalıdır";
  } else {
    let id = 101;

    for (let i = 0; i < elaveler.length; i++) {
      if (elaveler[i].id >= id) {
        id = elaveler[i].id + 1;
      }
    }

    if (index != -1) {
      id = elaveler[index].id;
    }

    let mehsul = {
      id: id,
      brand: brand,
      model: model,
      category: category,
      description: description,
      price: price,
      rating: rating,
      image: image,
      owner: indikiuser
    };

    if (index == -1) {
      elaveler.push(mehsul);
    } else {
      elaveler[index] = mehsul;
    }

    localStorage.setItem("elaveler", JSON.stringify(elaveler));
    localStorage.removeItem("deyisen");
    alert("Məhsul yadda saxlanıldı");
    window.location.href = "myproducts.html";
  }
});

document.getElementById("resetbutton").addEventListener("click", () => {
  let inputlar = document.querySelectorAll(".newproduct .form-control");

  for (let i = 0; i < inputlar.length; i++) {
    inputlar[i].value = "";
  }

  sekilgoster();
});
