const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const { create, getAll } = require("../controllers/reservationController");

router.post("/", auth, create);
router.get("/", auth, getAll);

module.exports = router;