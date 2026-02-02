const razorpay = require("../config/razorpay");
const crypto = require("crypto");
const Note = require("../models/note.model");

exports.createOrder = async (req, res) => {
  try {
    const { noteId } = req.body;

    const note = await Note.findById(noteId);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }

    const order = await razorpay.orders.create({
      amount: note.price * 100, // ₹ → paise
      currency: "INR",
      receipt: `note_${noteId}`,
    });

    res.status(200).json({
      success: true,
      order,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    res.status(500).json({ message: "Order creation failed" });
  }
};

exports.verifyPayment = async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      noteId,
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ message: "Payment verification failed" });
    }

    // TODO: save order + update earnings
    res.status(200).json({ success: true, message: "Payment verified" });
  } catch (error) {
    res.status(500).json({ message: "Verification error" });
  }
};
