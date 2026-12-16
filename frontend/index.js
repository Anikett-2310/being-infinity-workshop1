var users = [

  { id: 1, name: "John Doe", gender: "Male", image: "eps.png" },
  { id: 2, name: "Jane Smith", gender: "Female", image: "step.png" }
];

const image = document.querySelector("#profile-image");
const name = document.querySelector("#profile-name");
const gender = document.querySelector("#profile-gender");
const toggleButton = document.querySelector("#toggle-button");
const randomButton = document.querySelector("#random-button");

var curID = 0;

function updateProfile(user) {
  name.textContent = user.name;
  gender.textContent = user.gender;
  image.src = user.image;
  image.alt = `Portrait of ${user.name}`;
}

function toggleuser() {
  curID = (curID + 1) % users.length;
  updateProfile(users[curID]);
}

updateProfile(users[curID]);
toggleButton.addEventListener("click", toggleuser);

function randomUser() {
  fetch("https://randomuser.me/api/")
  .then(function(res){
    if (!res.ok) {
      throw new Error("Random user request failed: " + res.status);
    }
    return res.json();
  })
  .then(function(data){
    if (!data.results || !data.results[0]) {
      throw new Error("Random user response did not contain a user");
    }

    var person = data.results[0];
    updateProfile({
      name: person.name.first + " " + person.name.last,
      gender: person.gender,
      image: person.picture.large
    });
  })
  .catch(function(err){
    console.error("Could not load a random user:", err);
  });
}

randomButton.addEventListener("click", randomUser);

// 3D tilt and cursor-tracked glow on the profile card.
const card = document.querySelector(".card");

if (card && window.matchMedia("(hover: hover)").matches) {
  card.addEventListener("mousemove", function (event) {
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateX = ((y / rect.height) - 0.5) * -12;
    const rotateY = ((x / rect.width) - 0.5) * 12;

    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    card.style.setProperty("--glow-x", `${(x / rect.width) * 100}%`);
    card.style.setProperty("--glow-y", `${(y / rect.height) * 100}%`);
  });

  card.addEventListener("mouseleave", function () {
    card.style.transform = "";
  });
}

function spawnRipple(event, button) {
  const rect = button.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
  ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

  button.appendChild(ripple);
  ripple.addEventListener("animationend", function () {
    ripple.remove();
  });
}

document.addEventListener("click", function (event) {
  const button = event.target instanceof Element ? event.target.closest(".button") : null;
  if (button) {
    spawnRipple(event, button);
  }
});