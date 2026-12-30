const { Schema } = require("mongoose");

const UserSchema = new Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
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

module.exports = UserSchema;
