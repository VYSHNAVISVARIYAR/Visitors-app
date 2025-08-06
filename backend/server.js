const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Import visitor model
const visitorModel = require('./Models/visitor');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB connection
mongoose.connect(process.env.MONGO_URL || "mongodb://localhost:27017/visitor_management")
  .then(() => {
    console.log("Connected to MongoDB successfully");
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error);
  });

// API Routes with /api prefix for Kubernetes routing
app.get("/api/", (req, res) => {
  res.json({ message: "Visitor Management API is running!" });
});

app.post("/api/addVisitor", async (req, res) => {
  try {
    const getVisitorName = req.body.visitorName;
    const getPurpose = req.body.purpose;
    const getWhomToMeet = req.body.whomToMeet;
    const getDate = req.body.date;
    const getcheckOutTime = req.body.checkOutTime;

    let data_store = new visitorModel({
      visitorName: getVisitorName,
      purpose: getPurpose,
      whomToMeet: getWhomToMeet,
      date: getDate,
      checkOutTime: getcheckOutTime
    });

    await data_store.save();
    
    res.json({
      success: true,
      message: "Visitor added successfully",
      data: {
        visitorName: getVisitorName,
        purpose: getPurpose,
        whomToMeet: getWhomToMeet,
        date: getDate,
        checkOutTime: getcheckOutTime
      }
    });
  } catch (error) {
    console.error("Error adding visitor:", error);
    res.status(500).json({
      success: false,
      message: "Error adding visitor",
      error: error.message
    });
  }
});

// Get all visitors endpoint for frontend display
app.get("/api/visitors", async (req, res) => {
  try {
    const visitors = await visitorModel.find().sort({ createdAt: -1 });
    res.json({
      success: true,
      data: visitors
    });
  } catch (error) {
    console.error("Error fetching visitors:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching visitors",
      error: error.message
    });
  }
});

const PORT = process.env.PORT || 8001;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on port ${PORT}`);
});