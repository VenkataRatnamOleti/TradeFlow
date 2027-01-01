const { Schema } = require("mongoose");

const PositionsSchema = new Schema({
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

module.exports = { PositionsSchema };
