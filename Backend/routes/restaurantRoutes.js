const router = require("express").Router();
const { getAll, create } = require("../controllers/restaurantController");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

router.get("/", getAll);
router.post("/", auth, admin, create);

module.exports = router;