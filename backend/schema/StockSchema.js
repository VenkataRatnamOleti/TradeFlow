const { Schema } = require("mongoose");

const StockSchema = new Schema({
symbol:String,
    name: String,
    exchange: String,
    series: String,
    isin: String,
    price: Number,
    prevClose: Number,
    change: Number,
    changePercent: Number,
    open: Number,
    high: Number,
    low: Number,
    high52w: Number,
    low52w:Number,
    volume: Number,
});

module.exports = { StockSchema };