require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const PORT = process.env.PORT || 8080;
const MONGO_URI = process.env.MONGODB_URI;

const app = express();

app.listen(PORT, () => {
  console.log(`Server started at port : ${PORT}`);
  mongoose
    .connect(MONGO_URI)
    .then(() => {
      console.log("DB connected Successfully");
    })
    .catch((e) => {
      console.log(e);
    });
});

app.get("/", (req, res) => {
  res.send("Boilerplate code added");
});
