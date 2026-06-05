const express = require('express');
const Testimonial = require('../models/Testimonial');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const testimonials = await Testimonial.find({ isApproved: true }).sort('-createdAt');
        res.json(testimonials);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;