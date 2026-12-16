var express = require('express');
var path = require('path');
var app = express();
var port = process.env.PORT || 8000;

var users = [
  { id: 1, name: "John Doe", gender: "Male", image: "eps.png" },
  { id: 2, name: "Jane Smith", gender: "Female", image: "step.png" }
];

app.get("/api/users", function(req, res) {
  return res.status(200).json(users);
});

app.get("/api/users/:id", function(req, res) {
  var id = Number(req.params.id);
  var user = users.find(function(item) {
    return item.id === id;
  });

  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }

  return res.status(200).json(user);
});

app.use(express.static(path.join(__dirname, "frontend")));
app.listen(port, function() {
  console.log("Server is running on port http://localhost:" + port);
});