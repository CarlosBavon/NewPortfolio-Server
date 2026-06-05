const express = require('express');
const axios = require('axios');

const router = express.Router();

router.get('/stats', async (req, res) => {
    try {
        const response = await axios.get('https://api.github.com/users/CarlosBavon', {
            headers: { Authorization: `token ${process.env.GITHUB_TOKEN}` },
        });

        const reposResponse = await axios.get('https://api.github.com/users/CarlosBavon/repos?per_page=100', {
            headers: { Authorization: `token ${process.env.GITHUB_TOKEN}` },
        });

        const languages = {};
        reposResponse.data.forEach(repo => {
            if (repo.language) {
                languages[repo.language] = (languages[repo.language] || 0) + 1;
            }
        });

        res.json({
            followers: response.data.followers,
            following: response.data.following,
            publicRepos: response.data.public_repos,
            languages: Object.entries(languages).map(([name, count]) => ({ name, count })),
            lastUpdated: new Date().toISOString(),
        });
    } catch (error) {
        console.error('GitHub API error:', error);
        res.status(500).json({ message: 'Failed to fetch GitHub stats' });
    }
});

module.exports = router;