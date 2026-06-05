const express = require('express');
const Blog = require('../models/Blog');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const blogs = await Blog.find({ published: true }).sort('-createdAt');
        res.json(blogs);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

router.get('/:slug', async (req, res) => {
    try {
        const blog = await Blog.findOne({ slug: req.params.slug });
        if (!blog) return res.status(404).json({ message: 'Blog not found' });
        blog.views += 1;
        await blog.save();
        res.json(blog);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

module.exports = router;