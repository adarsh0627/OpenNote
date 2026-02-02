const express = require("express");
require("dotenv").config();
const cors = require("cors");

const connectDB  = require('./config/db');
const authRoutes = require('./routes/auth.routes');
const uploadRoutes = require('./routes/note.routes');
const notificationRoutes = require('./routes/notification.routes');
const paymentRoutes = require('./routes/payment.routes')

const app = express();
connectDB();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true,
  })
);


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/upload", uploadRoutes);
app.use("/api/v1/notifications", notificationRoutes);
app.use("/api/v1/payment", paymentRoutes);


app.get("/", (req, res) => {
  res.send("Backend is running");
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
