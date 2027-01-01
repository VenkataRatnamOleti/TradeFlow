const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({
  qty: {
    type: Number,
    require: true,
  },
  stock: {
    type: Schema.Types.ObjectId,
    ref: "Stock",
  },
  holder: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
});

module.exports = { HoldingsSchema };
