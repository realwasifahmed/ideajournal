const express = require('express')
const { verifyToken } = require('../middleware/auth')
const upload = require('../config/multer')

const router = express.Router()

router.use(verifyToken)

// POST /api/upload/idea-cover
router.post('/idea-cover', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image uploaded' })
  }
  res.json({ url: `/uploads/ideas/${req.file.filename}` })
})

// POST /api/upload/update-images
router.post('/update-images', upload.array('images', 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'No images uploaded' })
  }
  const urls = req.files.map((file) => `/uploads/updates/${file.filename}`)
  res.json({ urls })
})

module.exports = router
