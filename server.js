var express = require('express');
var path = require('path');
var app = express();
var port = process.env.PORT || 8000;

var users = [
  { id: 1, name: "John Doe", gender: "Male", image: "eps.png" },
  { id: 2, name: "Jane Smith", gender: "Female", image: "step.png" }
];
var nextId = 3;

app.use(express.json({ limit: "5mb" }));

function findUserIndex(id) {
  var numericId = Number(id);
  if (!Number.isInteger(numericId) || numericId < 1) {
    return -1;
  }
  return users.findIndex(function(user) {
    return user.id === numericId;
  });
}

function isRequestBody(body) {
  return body !== null && typeof body === "object" && !Array.isArray(body);
}

app.get("/api/users", function(req, res) {
  return res.status(200).json(users);
});

app.get("/api/users/randomuser", function(req, res) {
  if (users.length === 0) {
    return res.status(404).json({ message: "No users are available." });
  }
  var user = users[Math.floor(Math.random() * users.length)];
  return res.status(200).json(user);
});

app.get("/api/users/:id", function(req, res) {
  var index = findUserIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "User not found." });
  }
  return res.status(200).json(users[index]);
});

app.post("/api/users", function(req, res) {
  if (!isRequestBody(req.body)) {
    return res.status(400).json({ message: "A user object is required." });
  }

  var name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  var gender = typeof req.body.gender === "string" ? req.body.gender.trim() : "";
  if (!name || !gender) {
    return res.status(400).json({ message: "Name and gender are required." });
  }
  if (req.body.image !== undefined && typeof req.body.image !== "string") {
    return res.status(400).json({ message: "Image must be a string." });
  }

  var newUser = {
    id: nextId++,
    name: name,
    gender: gender
  };
  if (typeof req.body.image === "string" && req.body.image.trim()) {
    newUser.image = req.body.image.trim();
  }
  users.push(newUser);
  return res.status(201).json(newUser);
});

app.patch("/api/users/:id", function(req, res) {
  var index = findUserIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "User not found." });
  }
  if (!isRequestBody(req.body)) {
    return res.status(400).json({ message: "A user update object is required." });
  }

  var allowedFields = ["name", "gender", "image"];
  var fields = Object.keys(req.body);
  if (fields.length === 0 || fields.some(function(field) {
    return allowedFields.indexOf(field) === -1;
  })) {
    return res.status(400).json({ message: "Provide valid user fields to update." });
  }

  var user = users[index];
  if (Object.prototype.hasOwnProperty.call(req.body, "name")) {
    if (typeof req.body.name !== "string" || !req.body.name.trim()) {
      return res.status(400).json({ message: "Name must be a non-empty string." });
    }
    user.name = req.body.name.trim();
  }
  if (Object.prototype.hasOwnProperty.call(req.body, "gender")) {
    if (typeof req.body.gender !== "string" || !req.body.gender.trim()) {
      return res.status(400).json({ message: "Gender must be a non-empty string." });
    }
    user.gender = req.body.gender.trim();
  }
  if (Object.prototype.hasOwnProperty.call(req.body, "image")) {
    if (typeof req.body.image !== "string") {
      return res.status(400).json({ message: "Image must be a string." });
    }
    if (req.body.image.trim()) {
      user.image = req.body.image.trim();
    } else {
      delete user.image;
    }
  }

  return res.status(200).json(user);
});

app.delete("/api/users/:id", function(req, res) {
  var index = findUserIndex(req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "User not found." });
  }

  var deletedUser = users.splice(index, 1)[0];
  return res.status(200).json({ message: "User deleted.", user: deletedUser });
});

app.use(express.static(path.join(__dirname, "frontend")));
app.listen(port, function() {
  console.log("Server is running on port http://localhost:" + port);
});