const {
  addFunds,
  withdrawFunds,
} = require("../controllers/FundsController");

const router = require("express").Router();

router.route("/add").post(addFunds);
router.route("/withdraw").post(withdrawFunds);

module.exports = router;