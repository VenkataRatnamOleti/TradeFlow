const Holding = require("../model/HoldingsModel");

module.exports.index = async (req, res, next) => {
  try {
    const holdings = await Holding.find({holder:req.body.id});
    res
      .status(201)
      .json({ message: "Holdings fetched Successfully!", success: true, holdings });
    next();
  } catch (error) {
    console.error(error);
  }
};

module.exports.createHolding = async (req, res, next) => {
  try{
    const {qty, stock, holder} = req.body;
    let newHolding = new Holding({
      qty,stock,holder
    });
    newHolding.save();
    res
      .status(201)
      .json({ message: "Holding saved Successfully!", success: true });
    next();
  } catch (error) {
    console.error(error);
  }
}

module.exports.destroyHolding = async (req, res, next) => {
  try{
    const {id} = req.body;
    let response = await Holding.findByIdAndDelete(id);
    res
      .status(201)
      .json({ message: "Holding destroyed Successfully!", success: true, response });
    next();
  } catch (error) {
    console.error(error);
  }
}