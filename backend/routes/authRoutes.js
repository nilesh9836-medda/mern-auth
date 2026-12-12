
const express = require("express");
const router = express.Router();
const {userRegistration, userLogin, getCurrentUser, userLogout} = require("../controllers/authCtrl");
const protect = require("../middleware/authMiddleware");
router.post("/register", userRegistration);
router.post("/login", userLogin);
router.get("/me", protect, getCurrentUser);
router.post("/logout", userLogout);

module.exports = router;