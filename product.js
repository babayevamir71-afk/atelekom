let mehsul = mehsultap(localStorage.getItem("secilen"));

if (mehsul != null) {
  document.getElementById("productimg").src = mehsul.image;
  document.getElementById("productname").innerText = mehsul.brand + " " + mehsul.model;
  document.getElementById("productrating").innerHTML = ulduzlar(mehsul.rating);
  document.getElementById("productprice").innerText = mehsul.price + " AZN";
  document.getElementById("productabout").innerText = mehsul.description;
} else {
  window.location.href = "shop.html";
}

document.getElementById("addbutton").addEventListener("click", () => {
  sebeteat(mehsul.id);
});
