require('dotenv').config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

// 引入 Routes
const bookingRoutes = require("./routes/bookings");
const studentRoutes = require("./routes/students");
const courseRoutes = require("./routes/courses");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// 連接 MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// API 路由
app.use("/api/bookings", bookingRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/courses", courseRoutes);

// ✅ 修改的部分在這裡：
// 我們不再去讀取前端檔案，而是直接回傳一個簡單的訊息
app.get("/", (req, res) => {
  res.send("Hello! ArtMove Backend is running successfully!");
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`);
});
