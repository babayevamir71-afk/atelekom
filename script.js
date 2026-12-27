let users = [];

if (localStorage.getItem("users")) {
  users = JSON.parse(localStorage.getItem("users"));
}

if (localStorage.getItem("indikiuser")) {
  document.getElementById("loginitem").style.display = "none";
  document.getElementById("user").style.display = "flex";
  document.getElementById("indikiname").innerText = localStorage.getItem("indikiuser");
}

document.getElementById("logoutbutton").addEventListener("click", () => {
  localStorage.removeItem("indikiuser");
  localStorage.removeItem("sebet");
  document.getElementById("loginitem").style.display = "flex";
  document.getElementById("user").style.display = "none";
});

document.getElementById("searchbutton").addEventListener("click", () => {
  localStorage.setItem("axtaris", document.getElementById("navsearch").value);
});
