const mongoose = require("mongoose");
const User = require("./model/User");
const Holding = require("./model/HoldingsModel");
const Position = require("./model/PositionsModel");

require("dotenv").config();
const MONGO_URI = process.env.MONGODB_URI;

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("DB connected Successfully");
  })
  .catch((e) => {
    console.log(e);
  });

const getUser = async (req, res) => {
  let users = await User.find({ _id: "6b375063effef180f17743d1" });
  console.log(users);
};

getUser();

const updateUser = async (req, res) => {
  let positionIds = ["6b3531ce613778c813235938", "6b3531ce613778c813235937"];
  let holdingIds = [
    "6b3531ce613778c8132359c4",
    "6b3531ce613778c8132359c2",
    "6b3531ce613778c813235a00",
  ];
  for (let Id of positionIds) {
    let position = new Position({
        qty: 3,
        stock: Id,
        holder: "6b375063effef180f17743d1",
    });
    position.save();
  }
  for (let Id of holdingIds) {
    let holding = new Holding({
      qty: 2,
      stock: Id,
      holder: "6b375063effef180f17743d1",
    });
    holding.save();
  }
};

// updateUser();
