var users = [
  
  { name: "John Doe", gender: "Male", image: "eps.png" },    
  { name: "Jane Smith", gender: "Female", image: "step.png" }
  
];



const image = document.querySelector("#profile-image");
const name = document.querySelector("#profile-name");
const gender = document.querySelector("#profile-gender");
const toggleButton = document.querySelector("#toggle-button");
const randomButton = document.querySelector("#random-button");

var curID = 0;

function toggleuser() {
  curID = 1 - curID;
  var userName = document.getElementById("profile-name");
  var userGender = document.getElementById("profile-gender");
  var userImage = document.getElementById("profile-image");

  userName.textContent = users[curID].name;
  userGender.textContent = users[curID].gender;
  userImage.src = users[curID].image;
  userImage.alt = `Portrait of ${users[curID].name}`;
}

toggleButton.addEventListener("click", toggleuser);

function randomUser() {
  fetch("https://randomuser.me/api/")
  .then(function(res){
    return res.json();
  })
  .then(function(data){
    var userName = document.getElementById("profile-name");
    var userGender = document.getElementById("profile-gender");
    var userImage = document.getElementById("profile-image");

    userName.textContent = data.results[0].name.first + " " + data.results[0].name.last;
    userGender.textContent = data.results[0].gender;
    userImage.src = data.results[0].picture.large;
    userImage.alt = `Portrait of ${data.results[0].name.first} ${data.results[0].name.last}`;
  })
  .catch(function(err){
    console.log("Error occured:"+err);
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