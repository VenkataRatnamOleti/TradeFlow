const { index } = require("../controllers/HoldingController");

const router = require("express").Router();

router.route("/").get(index);

module.exports = router;
