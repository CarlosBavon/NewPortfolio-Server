const express = require('express');
const Newsletter = require('../models/Newsletter');

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }

        const existing = await Newsletter.findOne({ email });
        if (existing) {
            return res.status(400).json({
                success: false,
                message: 'This email is already subscribed'
            });
        }

        await Newsletter.create({ email });

        res.status(201).json({
            success: true,
            message: 'Successfully subscribed to newsletter!'
        });
    } catch (error) {
        console.error('Newsletter error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error. Please try again.'
        });
    }
});

module.exports = router;