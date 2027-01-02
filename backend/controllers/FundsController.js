const User = require("../model/User");

module.exports.addFunds = async (req, res, next) => {
  try {
    const { id, amount } = req.body;
    let response = await User.findByIdAndUpdate(id, {
      $inc: { totalAddedMoney: amount, availableBalance: amount },
    });

    res
      .status(201)
      .json({ message: "Funds Added Successfully!", success: true, response });
    next();
  } catch (error) {
    console.error(error);
  }
};

module.exports.withdrawFunds = async (req, res, next) => {
  try {
    const { id, amount } = req.body;
    let response = await User.findByIdAndUpdate(id, {
      $inc: { totalAddedMoney: -amount, availableBalance: -amount },
    });
    res
      .status(201)
      .json({
        message: "Funds Withdraw Successfully!",
        success: true,
        response,
      });
    next();
  } catch (error) {
    console.error(error);
  }
};
