require('dotenv').config()
const express = require('express')
const cors = require('cors')
const path = require('path')
const connectDB = require('./src/config/db')

const authRoutes = require('./src/routes/auth')
const ideaRoutes = require('./src/routes/ideas')
const updateRoutes = require('./src/routes/updates')
const uploadRoutes = require('./src/routes/upload')
const previewRoutes = require('./src/routes/preview')

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

// Health check (must be before routes with catch-all middleware)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/ideas', ideaRoutes)
app.use('/api', updateRoutes)
app.use('/api/upload', uploadRoutes)
app.use('/api/preview', previewRoutes)

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    error: err.message || 'Something broke!',
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' })
})

const PORT = process.env.PORT || 5000

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
  })
})
