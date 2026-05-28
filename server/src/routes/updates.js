const express = require('express')
const fs = require('fs')
const path = require('path')
const Idea = require('../models/Idea')
const Update = require('../models/Update')
const LinkPreview = require('../models/LinkPreview')
const { verifyToken } = require('../middleware/auth')
const upload = require('../config/multer')
const { extractUrlsFromJson } = require('../utils/extractUrls')
const { scrapeOg } = require('../utils/scrapeOg')

const router = express.Router()

// POST /api/ideas/:ideaId/updates - Create update
router.post('/ideas/:ideaId/updates', verifyToken, upload.array('images', 10), async (req, res) => {
  try {
    const idea = await Idea.findOne({ _id: req.params.ideaId, userId: req.userId })
    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' })
    }

    const { title, content } = req.body
    if (!title || !content) {
      return res.status(400).json({ error: 'Title and content are required' })
    }

    let parsedContent
    try {
      parsedContent = JSON.parse(content)
    } catch {
      parsedContent = content
    }

    // Handle images
    const imagePaths = req.files
      ? req.files.map((file) => `/uploads/updates/${file.filename}`)
      : []

    // Extract URLs and fetch previews
    const urls = extractUrlsFromJson(parsedContent)
    const embeds = []

    for (const url of urls) {
      let preview = await LinkPreview.findOne({ url })

      if (preview && !preview.isStale()) {
        embeds.push({
          url: preview.url,
          title: preview.title,
          description: preview.description,
          image: preview.image,
          siteName: preview.siteName,
        })
      } else {
        const ogData = await scrapeOg(url)
        if (ogData) {
          await LinkPreview.findOneAndUpdate(
            { url },
            { ...ogData, fetchedAt: new Date() },
            { upsert: true, new: true }
          )
          embeds.push(ogData)
        }
      }
    }

    const update = new Update({
      ideaId: req.params.ideaId,
      userId: req.userId,
      title: title.trim(),
      content: parsedContent,
      images: imagePaths,
      embeds,
    })

    await update.save()
    res.status(201).json({ update })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to create update' })
  }
})

// GET /api/ideas/:ideaId/updates - List updates
router.get('/ideas/:ideaId/updates', verifyToken, async (req, res) => {
  try {
    const idea = await Idea.findOne({ _id: req.params.ideaId, userId: req.userId })
    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' })
    }

    const updates = await Update.find({ ideaId: req.params.ideaId })
      .sort({ createdAt: -1 })

    res.json({ updates })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch updates' })
  }
})

// PUT /api/updates/:id - Update an update
router.put('/updates/:id', verifyToken, upload.array('images', 10), async (req, res) => {
  try {
    const update = await Update.findOne({ _id: req.params.id, userId: req.userId })
    if (!update) {
      return res.status(404).json({ error: 'Update not found' })
    }

    const { title, content, removedImages } = req.body

    if (title) update.title = title.trim()
    if (content) {
      let parsedContent
      try {
        parsedContent = JSON.parse(content)
      } catch {
        parsedContent = content
      }
      update.content = parsedContent

      // Re-scan URLs if content changed
      const newUrls = extractUrlsFromJson(parsedContent)
      const existingUrls = update.embeds.map((e) => e.url)
      const urlsToFetch = newUrls.filter((url) => !existingUrls.includes(url))

      for (const url of urlsToFetch) {
        let preview = await LinkPreview.findOne({ url })
        if (preview && !preview.isStale()) {
          update.embeds.push({
            url: preview.url,
            title: preview.title,
            description: preview.description,
            image: preview.image,
            siteName: preview.siteName,
          })
        } else {
          const ogData = await scrapeOg(url)
          if (ogData) {
            await LinkPreview.findOneAndUpdate(
              { url },
              { ...ogData, fetchedAt: new Date() },
              { upsert: true, new: true }
            )
            update.embeds.push(ogData)
          }
        }
      }
    }

    // Handle new images
    if (req.files && req.files.length > 0) {
      const newPaths = req.files.map((file) => `/uploads/updates/${file.filename}`)
      update.images.push(...newPaths)
    }

    // Handle removed images
    if (removedImages) {
      let toRemove = []
      try {
        toRemove = JSON.parse(removedImages)
      } catch {
        toRemove = [removedImages]
      }

      for (const imagePath of toRemove) {
        const fullPath = path.join(process.cwd(), imagePath)
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath)
        }
        update.images = update.images.filter((img) => img !== imagePath)
      }
    }

    await update.save()
    res.json({ update })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update' })
  }
})

// DELETE /api/updates/:id - Delete update
router.delete('/updates/:id', verifyToken, async (req, res) => {
  try {
    const update = await Update.findOne({ _id: req.params.id, userId: req.userId })
    if (!update) {
      return res.status(404).json({ error: 'Update not found' })
    }

    // Delete images from disk
    for (const imagePath of update.images) {
      const fullPath = path.join(process.cwd(), imagePath)
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath)
      }
    }

    await update.deleteOne()
    res.json({ message: 'Update deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to delete update' })
  }
})

module.exports = router
