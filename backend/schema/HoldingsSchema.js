const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({
  name: {
    type: String,
    require: true,
  },
  qty: {
    type: Number,
    require: true,
  },
  avg: {
    type: Number,
    require: true,
  },
  price: {
    type: Number,
    require: true,
  },
  net: {
    type: String,
    require: true,
  },
  day: {
    type: String,
    require: true,
  },
});

module.exports = { HoldingsSchema };
