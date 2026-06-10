const express = require("express");
const app = express(); // creating an instance of the server and storing it in the app variable

app.get("/", (req, res) => {
  res.send("Hello World!"); // sending a response to the client
});

app.get("/about", (req, res) => {
  res.send("Welcome to about page");
});

app.listen(3000, () => {
  // starting the server
  console.log("Server is running on port 3000");
});
