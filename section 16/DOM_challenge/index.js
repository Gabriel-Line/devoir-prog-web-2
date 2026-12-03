
var button = document.querySelector("button");
var googleLink = document.querySelector("li a");
var listItems = document.querySelectorAll(".list");

listItems[1].classList.add("second");
listItems[2].innerHTML = "Third";
button.classList.add("bouton-modifie");
googleLink.classList.add("lien-modifie");

button.addEventListener("click", function() {
  button.classList.toggle("bouton-actif");
});