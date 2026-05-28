const express = require('express')
const jwt = require('jsonwebtoken')
const fs = require('fs')
const path = require('path')
const User = require('../models/User')
const { verifyToken } = require('../middleware/auth')
const upload = require('../config/multer')

const router = express.Router()

function generateToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '7d' })
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    if (password.length < 6) {
      return res.status(400).json({ error: 'Password must be at least 6 characters' })
    }

    const existing = await User.findOne({ email: email.toLowerCase() })
    if (existing) {
      return res.status(409).json({ error: 'Email already registered' })
    }

    const user = new User({ email, password })
    await user.save()

    const token = generateToken(user._id)
    res.status(201).json({
      token,
      user: { id: user._id, email: user.email },
    })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Registration failed' })
  }
})

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' })
    }

    const user = await User.findOne({ email: email.toLowerCase() })
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const isMatch = await user.comparePassword(password)
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' })
    }

    const token = generateToken(user._id)
    res.json({
      token,
      user: { id: user._id, email: user.email },
    })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Login failed' })
  }
})

// GET /api/auth/me
router.get('/me', verifyToken, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-password')
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }
    res.json({ user })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to fetch user' })
  }
})

// PUT /api/auth/me — Update profile
router.put('/me', verifyToken, upload.single('avatar'), async (req, res) => {
  try {
    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    const { name } = req.body

    if (name !== undefined) {
      const trimmed = name.trim()
      if (trimmed.length > 50) {
        return res.status(400).json({ error: 'Name cannot exceed 50 characters' })
      }
      user.name = trimmed || null
    }

    if (req.file) {
      // Delete old avatar
      if (user.avatar) {
        const oldPath = path.join(process.cwd(), user.avatar)
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath)
        }
      }
      user.avatar = `/uploads/avatars/${req.file.filename}`
    }

    await user.save()
    res.json({ user })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to update profile' })
  }
})

// POST /api/auth/onboarding — Save onboarding step progress
router.post('/onboarding', verifyToken, async (req, res) => {
  try {
    const { tourId, stepIndex } = req.body
    if (!tourId || typeof stepIndex !== 'number' || stepIndex < 0) {
      return res.status(400).json({ error: 'Invalid tourId or stepIndex' })
    }

    const user = await User.findById(req.userId)
    if (!user) {
      return res.status(404).json({ error: 'User not found' })
    }

    user.onboarding.set(tourId, stepIndex)
    await user.save()

    res.json({ onboarding: Object.fromEntries(user.onboarding) })
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to save onboarding progress' })
  }
})

module.exports = router
