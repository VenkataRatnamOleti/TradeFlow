const {
  index,
  createPosition,
  destroyPosition,
} = require("../controllers/PositionController");

const router = require("express").Router();

router.route("/").get(index).post(createPosition);
router.route("/delete").post(destroyPosition);

module.exports = router;