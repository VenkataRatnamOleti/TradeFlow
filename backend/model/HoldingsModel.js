import { model, Model } from "mongoose";
import { HoldingsSchema } from "../schema/HoldingsSchema";

const HoldingsModel = new model("holding", HoldingsSchema);

module.exports = { HoldingsModel };
