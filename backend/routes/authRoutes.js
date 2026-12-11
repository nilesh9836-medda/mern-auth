
const express = require("express");
const router = express.Router();
const {userRegistration, userLogin, getCurrentUser} = require("../controllers/authCtrl");
const protect = require("../middleware/authMiddleware");
router.post("/register", userRegistration);
router.post("/login", userLogin);
router.get("/me", protect, getCurrentUser);

module.exports = router;