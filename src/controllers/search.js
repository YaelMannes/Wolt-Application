const searchService = require('../services/search');

const search = async (req, res) => {
    const { query } = req.params;

    if (!query || !query.trim()) {
        return res.status(400).json({ error: 'Search query is required' });
    }

    try {
        const results = await searchService.search(query.trim());
        return res.status(200).json(results);
    } catch (error) {
        return res.status(500).json({ error: 'Failed to perform search' });
    }
};

module.exports = {
    search
};
