const express = require("express");
const router = express.Router();

const {
  signUpController,
  signInController,
  getProfileController,
} = require("../controllers/auth.controller");

const { authMiddleware } = require("../middlewares/auth.middleware");

router.post("/sign-up", signUpController);
router.post("/sign-in", signInController);
router.get("/profile", authMiddleware, getProfileController);

module.exports = router;
