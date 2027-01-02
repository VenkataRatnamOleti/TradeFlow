const {
  index,
  createHolding,
  destroyHolding,
} = require("../controllers/HoldingController");

const router = require("express").Router();

router.route("/").get(index).post(createHolding);
router.route("/delete").post(destroyHolding);

module.exports = router;