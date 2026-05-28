const express = require('express')
const LinkPreview = require('../models/LinkPreview')
const { scrapeOg } = require('../utils/scrapeOg')

const router = express.Router()

// POST /api/preview
router.post('/', async (req, res) => {
  try {
    const { url } = req.body
    if (!url) {
      return res.status(400).json({ error: 'URL is required' })
    }

    // Check cache
    let preview = await LinkPreview.findOne({ url })
    if (preview && !preview.isStale()) {
      return res.json({ preview })
    }

    // Scrape
    const ogData = await scrapeOg(url)
    if (!ogData) {
      return res.status(422).json({ error: 'Could not fetch preview' })
    }

    // Save to cache
    preview = await LinkPreview.findOneAndUpdate(
      { url },
      { ...ogData, fetchedAt: new Date() },
      { upsert: true, new: true }
    )

    res.json({ preview })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch preview' })
  }
})

module.exports = router
