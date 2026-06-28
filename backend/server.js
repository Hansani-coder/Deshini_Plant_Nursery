const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// Import Routes
const queryRoutes = require("./Routes/CustomerSupport/QueryRoutes");
const tutorialRoutes = require("./Routes/CustomerSupport/tutorialRoutes");
const paymentRoutes = require("./Routes/PaymentMethod/PaymentRoutes");
const financeRoutes = require("./Routes/Finance/FinanceRoutes");
const authRoutes = require("./Routes/UserRoutes/auth");


const app = express();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => {
    console.error("MongoDB connection error:", err);
    process.exit(1); // Exit if connection fails
  });

// Middleware
app.use(cors());
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
  res.json("Flower Nursery API is running...");
});

// Customer Support Routes
app.use("/queries", queryRoutes);
app.use("/api/tutorials", tutorialRoutes);

// User Authentication Routes
app.use("/api/auth", authRoutes);

// Payment Routes
app.use("/payments", paymentRoutes);

// Finance Routes
app.use("/finance", financeRoutes);

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
