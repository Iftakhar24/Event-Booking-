const mongoose = require("mongoose");

// Create Booking Schema
const bookingSchema = new mongoose.Schema(
    {
        event: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Event",
            required: true
        },

        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        }
    },
    {
        timestamps: true
    }
);

// Prevent duplicate booking for the same event and email
bookingSchema.index(
    { event: 1, email: 1 },
    { unique: true }
);

// Export Booking Model
const Booking = mongoose.model("Booking", bookingSchema);

module.exports = Booking;