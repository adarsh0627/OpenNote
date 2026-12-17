const express = require("express");
const router = express.Router();

const {
  signUpController,
  signInController,
  getProfileController,
  refreshTokenController,
  logoutController,
  updateProfileController,
} = require("../controllers/auth.controller");

const { authMiddleware } = require("../middlewares/auth.middleware");

const { validateSignUp, validateSignIn } = require("../validators/auth.validator");
const { authLimiter } = require("../middlewares/rateLimiter.middleware");

router.post("/sign-up", authLimiter, validateSignUp, signUpController);
router.post("/sign-in", authLimiter, validateSignIn, signInController);
router.post("/refresh", refreshTokenController);
router.post("/logout", authMiddleware, logoutController);
router.patch("/profile", authMiddleware, updateProfileController);
router.get("/profile", authMiddleware, getProfileController);

module.exports = router;
