const express = require('express');
const Contact = require('../models/Contact');
const { sendAdminContactNotification, sendUserAcknowledgement } = require('../utils/email');

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: 'Name, email, and message are required'
            });
        }

        // Save to database
        const contact = await Contact.create({
            name,
            email,
            subject: subject || 'General Inquiry',
            message,
        });

        await sendAdminContactNotification(
            name,
            email,
            subject || 'General Inquiry',
            message
        );

        await sendUserAcknowledgement(email, name);

        res.status(201).json({
            success: true,
            message: 'Message sent successfully! I will get back to you soon.'
        });
    } catch (error) {
        console.error('Contact form error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again later.'
        });
    }
});

module.exports = router;
