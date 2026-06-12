const Title = document.querySelector("#titre");
const form = document.querySelector("#favori-form");
const url = document.querySelector("#url");
const description = document.querySelector("#description");
const Favs = document.querySelector(".favoris-container");

function createLis() {
	const li = document.createElement("li");
	const Name = document.createElement("a");
	const Description = document.createElement("p");

	Name.textContent = Title.value;
	Description.textContent = description.value;

	Name.href = url.value;
	Name.target = "_blank";

	Favs.appendChild(li);
	li.append(Name, Description);
}

form.addEventListener("submit", (e) => {
	e.preventDefault();

	createLis();

	console.log(Title.value);
	console.log(url.value);
	console.log(description.value);
});
