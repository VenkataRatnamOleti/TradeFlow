const express = require("express");
const port = 8080;

const app = express();

app.listen(port, () => {
  console.log(`Server started at port : ${port}`);
});

app.get("/", (req, res) => {
  res.send("Boilerplate code added");
});
