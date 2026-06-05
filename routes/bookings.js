const express = require('express');
const Booking = require('../models/Booking');
const { sendAdminBookingNotification } = require('../utils/email');

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { name, email, phone, service, preferredDate, message } = req.body;

        if (!name || !email || !service) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, and service are required'
            });
        }

        const booking = await Booking.create({
            name,
            email,
            phone,
            service,
            preferredDate: preferredDate ? new Date(preferredDate) : null,
            message,
        });

        await sendAdminBookingNotification(booking);

        res.status(201).json({
            success: true,
            message: 'Booking request sent! I will confirm within 24 hours.'
        });
    } catch (error) {
        console.error('Booking error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again.'
        });
    }
});

module.exports = router;
