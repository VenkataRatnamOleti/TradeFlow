const { model } = require("mongoose");
const { StockSchema } = require("../schema/StockSchema");

const Stock = new model("Stock", StockSchema);

module.exports =  StockSchema;