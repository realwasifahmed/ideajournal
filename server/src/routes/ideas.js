const express = require('express')
const fs = require('fs')
const path = require('path')
const Idea = require('../models/Idea')
const Update = require('../models/Update')
const { verifyToken } = require('../middleware/auth')
const upload = require('../config/multer')

const router = express.Router()

// All routes protected
router.use(verifyToken)

// POST /api/ideas - Create idea
router.post('/', upload.single('coverImage'), async (req, res) => {
  try {
    const { title, category, description, tags, metadata } = req.body

    if (!title || !category || !description) {
      return res.status(400).json({ error: 'Title, category, and description are required' })
    }

    let parsedDescription
    try {
      parsedDescription = JSON.parse(description)
    } catch {
      parsedDescription = description
    }

    const ideaData = {
      userId: req.userId,
      title: title.trim(),
      category,
      description: parsedDescription,
      tags: tags ? JSON.parse(tags) : [],
      metadata: metadata ? new Map(Object.entries(JSON.parse(metadata))) : new Map(),
      coverImage: req.file ? `/uploads/ideas/${req.file.filename}` : null,
    }

    const idea = new Idea(ideaData)
    await idea.save()

    res.status(201).json({ idea })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to create idea' })
  }
})

// GET /api/ideas - List ideas
router.get('/', async (req, res) => {
  try {
    const { status, category, search } = req.query

    const query = { userId: req.userId }
    if (status && status !== 'all') query.status = status
    if (category && category !== 'all') query.category = category
    if (search) {
      query.title = { $regex: search, $options: 'i' }
    }

    const ideas = await Idea.find(query)
      .sort({ updatedAt: -1 })
      .select('-description')

    res.json({ ideas, count: ideas.length })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch ideas' })
  }
})

// GET /api/ideas/:slug - Get single idea
router.get('/:slug', async (req, res) => {
  try {
    const idea = await Idea.findOne({ slug: req.params.slug, userId: req.userId })
    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' })
    }

    const updatesCount = await Update.countDocuments({ ideaId: idea._id })
    res.json({ idea, updatesCount })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch idea' })
  }
})

// PUT /api/ideas/:id - Update idea
router.put('/:id', upload.single('coverImage'), async (req, res) => {
  try {
    const idea = await Idea.findOne({ _id: req.params.id, userId: req.userId })
    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' })
    }

    const { title, category, description, tags, metadata } = req.body

    if (title) idea.title = title.trim()
    if (category) idea.category = category
    if (description) {
      try {
        idea.description = JSON.parse(description)
      } catch {
        idea.description = description
      }
    }
    if (tags) {
      try {
        idea.tags = JSON.parse(tags)
      } catch {
        idea.tags = []
      }
    }
    if (metadata) {
      try {
        idea.metadata = new Map(Object.entries(JSON.parse(metadata)))
      } catch {
        // keep existing
      }
    }

    // Handle cover image
    if (req.file) {
      // Delete old cover image
      if (idea.coverImage) {
        const oldPath = path.join(process.cwd(), idea.coverImage)
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath)
        }
      }
      idea.coverImage = `/uploads/ideas/${req.file.filename}`
    }

    await idea.save()
    res.json({ idea })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update idea' })
  }
})

// POST /api/ideas/:id/drop - Archive idea
router.post('/:id/drop', async (req, res) => {
  try {
    const idea = await Idea.findOne({ _id: req.params.id, userId: req.userId })
    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' })
    }

    const { dropReason } = req.body
    let parsedDropReason = null
    if (dropReason) {
      try {
        parsedDropReason = JSON.parse(dropReason)
      } catch {
        parsedDropReason = dropReason
      }
    }

    idea.status = 'dropped'
    idea.dropReason = parsedDropReason
    idea.droppedAt = new Date()
    await idea.save()

    // Create system update for timeline
    const systemUpdate = new Update({
      ideaId: idea._id,
      userId: req.userId,
      title: 'Idea Archived',
      content: parsedDropReason || { type: 'doc', content: [{ type: 'paragraph' }] },
      images: [],
      embeds: [],
      isSystem: true,
      systemType: 'archived',
    })
    await systemUpdate.save()

    res.json({ idea, systemUpdate })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to archive idea' })
  }
})

// POST /api/ideas/:id/undrop - Revive idea
router.post('/:id/undrop', async (req, res) => {
  try {
    const idea = await Idea.findOne({ _id: req.params.id, userId: req.userId })
    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' })
    }

    const { reviveReason } = req.body
    let parsedReviveReason = null
    if (reviveReason) {
      try {
        parsedReviveReason = JSON.parse(reviveReason)
      } catch {
        parsedReviveReason = reviveReason
      }
    }

    idea.status = 'active'
    idea.dropReason = null
    idea.droppedAt = null
    await idea.save()

    // Create system update for timeline
    const systemUpdate = new Update({
      ideaId: idea._id,
      userId: req.userId,
      title: 'Idea Revived',
      content: parsedReviveReason || { type: 'doc', content: [{ type: 'paragraph' }] },
      images: [],
      embeds: [],
      isSystem: true,
      systemType: 'revived',
    })
    await systemUpdate.save()

    res.json({ idea, systemUpdate })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to revive idea' })
  }
})

// DELETE /api/ideas/:id - Delete idea
router.delete('/:id', async (req, res) => {
  try {
    const idea = await Idea.findOne({ _id: req.params.id, userId: req.userId })
    if (!idea) {
      return res.status(404).json({ error: 'Idea not found' })
    }

    // Cascade delete: remove all updates and their images
    const updates = await Update.find({ ideaId: idea._id })
    for (const update of updates) {
      for (const imagePath of update.images) {
        const fullPath = path.join(process.cwd(), imagePath)
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath)
        }
      }
      await update.deleteOne()
    }

    // Delete cover image
    if (idea.coverImage) {
      const coverPath = path.join(process.cwd(), idea.coverImage)
      if (fs.existsSync(coverPath)) {
        fs.unlinkSync(coverPath)
      }
    }

    await idea.deleteOne()
    res.json({ message: 'Idea deleted' })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to delete idea' })
  }
})

module.exports = router
