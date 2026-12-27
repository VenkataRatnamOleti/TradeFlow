import { model } from "mongoose";
import { PositionsSchema } from "../schema/PositionsSchema";

const PositionsModel = new model("position", PositionsSchema);

module.exports = { PositionsModel };
