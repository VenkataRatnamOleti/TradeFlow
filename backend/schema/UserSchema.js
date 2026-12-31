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
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Your password is required"],
    },

    // Wallet & Money Added
    availableBalance: {
      type: Number,
      default: 10000,
    },
    totalAddedMoney: {
      type: Number,
      default: 10000,
    },

    // Holdings Summary (Long-term stocks)
    holdingsSummary: {
      totalInvestment: { type: Number, default: 0 },
      currentValue: { type: Number, default: 0 },
      totalPnL: { type: Number, default: 0 },
    },

    // Positions Summary (Intraday / Active trades)
    positionsSummary: {
      totalInvestment: { type: Number, default: 0 },
      currentValue: { type: Number, default: 0 },
      totalPnL: { type: Number, default: 0 },
    },

    // User's Watchlist (References your Stock model)
    watchlist: [
      {
        type: Schema.Types.ObjectId,
        ref: "Stock",
      },
    ],
  },
  { timestamps: true },
);

UserSchema.pre("save", async () => {
  this.password = await bcrypt.hash(this.password, 12);
});

module.exports = UserSchema;
