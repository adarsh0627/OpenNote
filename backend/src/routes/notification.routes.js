const express = require("express");
const {
  getNotificationsController,
  markNotificationReadController,
} = require("../controllers/notification.controller");
const { authMiddleware } = require("../middlewares/auth.middleware");

const Notification = require("../models/notification.model");

const router = express.Router();

router.get("/", authMiddleware, getNotificationsController);

router.patch("/read-all", authMiddleware, async (req, res, next) => {
  try {
    await Notification.updateMany({ user: req.user.id, isRead: false }, { isRead: true });
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/read", authMiddleware, markNotificationReadController);

module.exports = router;
