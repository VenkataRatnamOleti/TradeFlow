import { model } from "mongoose";
import { OrdersSchema } from "../schema/OrdersSchema";

const OrdersModel = new model("order", OrdersSchema);

module.exports = { OrdersModel };
