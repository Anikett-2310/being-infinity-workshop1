const users = [
  { name: "Aniket", gender: "Male", image: "john.png" },
  { name: "Epstein", gender: "Others", image: "eps.png" }
];

const image = document.querySelector("#profile-image");
const name = document.querySelector("#profile-name");
const gender = document.querySelector("#profile-gender");
const toggleButton = document.querySelector("#toggle-button");
const randomButton = document.querySelector("#random-button");

let currentIndex = 0;

function renderUser(index) {
  const user = users[index];
  image.src = user.image;
  image.alt = `Portrait of ${user.name}`;
  name.textContent = user.name;
  gender.textContent = user.gender;
  currentIndex = index;
}

toggleButton.addEventListener("click", () => {
  renderUser(currentIndex === 0 ? 1 : 0);
});

randomButton.addEventListener("click", () => {
  let nextIndex = currentIndex;

  while (nextIndex === currentIndex) {
    nextIndex = Math.floor(Math.random() * users.length);
  }

  renderUser(nextIndex);
});