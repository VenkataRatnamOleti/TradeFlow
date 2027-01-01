const { Schema } = require("mongoose");
const bcrypt = require("bcrypt");

const UserSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "Your username is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Your email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Your Phone Number is required"],
      unique: true,
    },
    password: {
      type: String,
      required: [true, "Your password is required"],
    },

    availableBalance: {
      type: Number,
      default: 10000,
    },
    totalAddedMoney: {
      type: Number,
      default: 10000,
    },

    holdingsSummary: {
      totalInvestment: { type: Number, default: 0 },
      currentValue: { type: Number, default: 0 },
      totalPnL: { type: Number, default: 0 },
    },

    positionsSummary: {
      totalInvestment: { type: Number, default: 0 },
      currentValue: { type: Number, default: 0 },
      totalPnL: { type: Number, default: 0 },
    },

    holdings: [
      {
        type: Schema.Types.ObjectId,
        ref: "Holding",
      },
    ],

    positions: [
      {
        type: Schema.Types.ObjectId,
        ref: "Position",
      },
    ],

    orders: [
      {
        type: Schema.Types.ObjectId,
        ref: "Order",
      },
    ],

    watchlist: [
      {
        type: Schema.Types.ObjectId,
        ref: "Stock",
      },
    ],
  },
  { timestamps: true },
);

UserSchema.pre("save", async function () {
  this.password = await bcrypt.hash(this.password, 12);
});

module.exports = UserSchema;
