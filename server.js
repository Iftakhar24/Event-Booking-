// Import required packages
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

// Import Routes
const eventRoutes = require("./routes/eventRoutes");

// Create Express application
const app = express();

// Middleware
app.use(express.json());

// API Routes
app.use("/api/events", eventRoutes);

// Home Route
app.get("/", (req, res) => {
    res.send("Event Booking API is running!");
});

// Connect MongoDB Atlas
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });