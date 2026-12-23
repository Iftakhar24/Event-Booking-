const express = require("express");
const router = express.Router();


const Event = require("../models/event");
const Booking = require("../models/booking");

// Create a new event
router.post("/", async (req, res) => {
    try {
        const { title, date, totalSeats } = req.body;

        if (!title || !date || !totalSeats || totalSeats < 1) {
            return res.status(400).json({
                message: "Please provide valid event details"
            });
        }

        const event = await Event.create({
            title,
            date,
            totalSeats
        });

        res.status(201).json({
            message: "Event created successfully",
            event
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Get all events
router.get("/", async (req, res) => {
    try {
        const events = await Event.find();

        res.status(200).json(events);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Book a seat for an event
router.post("/:id/book", async (req, res) => {
    try {
        const { name, email } = req.body;
        const eventId = req.params.id;

        // Check required fields
        if (!name || !email) {
            return res.status(400).json({
                message: "Name and email are required"
            });
        }

        // Find event
        const event = await Event.findById(eventId);

        if (!event) {
            return res.status(404).json({
                message: "Event not found"
            });
        }

        // Check duplicate booking
        const existingBooking = await Booking.findOne({
            event: eventId,
            email: email.toLowerCase()
        });

        if (existingBooking) {
            return res.status(400).json({
                message: "You have already booked this event"
            });
        }

        // Count existing bookings
        const totalBookings = await Booking.countDocuments({
            event: eventId
        });

        // Check available seats
        if (totalBookings >= event.totalSeats) {
            return res.status(400).json({
                message: "No seats available"
            });
        }

        // Create booking
        const booking = await Booking.create({
            event: eventId,
            name,
            email
        });

        res.status(201).json({
            message: "Booking successful",
            booking
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({
                message: "You have already booked this event"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
});


module.exports = router;
