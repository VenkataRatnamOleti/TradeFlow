const Position = require("../model/PositionsModel");

module.exports.index = async (req, res, next) => {
  try {
    const positions = await Position.find({holder:req.body.id});
    res
      .status(201)
      .json({ message: "Position fetched Successfully!", success: true, positions });
    next();
  } catch (error) {
    console.error(error);
  }
};

module.exports.createPosition = async (req, res, next) => {
  try{
    const {qty, stock, holder} = req.body;
    let newPosition = new Position({
      qty,stock,holder
    });
    newPosition.save();
    res
      .status(201)
      .json({ message: "Position saved Successfully!", success: true });
    next();
  } catch (error) {
    console.error(error);
  }
}

module.exports.destroyPosition = async (req, res, next) => {
  try{
    const {id} = req.body;
    let response = await Position.findByIdAndDelete(id);
    res
      .status(201)
      .json({ message: "Position destroyed Successfully!", success: true, response });
    next();
  } catch (error) {
    console.error(error);
  }
}