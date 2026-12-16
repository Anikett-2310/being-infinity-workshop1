var users = [
  { name: "Aniket", gender: "Male", image: "john.png" },
  { name: "Epstein", gender: "Others", image: "eps.png" },    
  { name: "jane", gender: "Female", image: "jane.png" }
  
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