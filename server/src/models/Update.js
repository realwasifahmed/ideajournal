const mongoose = require('mongoose')
const fs = require('fs')
const path = require('path')

const updateSchema = new mongoose.Schema({
  ideaId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Idea',
    required: true,
    index: true,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  content: {
    type: Object,
    required: [true, 'Content is required'],
  },
  images: {
    type: [String],
    default: [],
  },
  embeds: {
    type: [{
      url: String,
      title: String,
      description: String,
      image: String,
      siteName: String,
    }],
    default: [],
  },
  isSystem: {
    type: Boolean,
    default: false,
  },
  systemType: {
    type: String,
    enum: ['archived', 'revived', null],
    default: null,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
})

updateSchema.index({ ideaId: 1, createdAt: -1 })

updateSchema.pre('deleteOne', { document: true, query: false }, async function () {
  for (const imagePath of this.images) {
    const fullPath = path.join(process.cwd(), imagePath)
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath)
    }
  }
})

module.exports = mongoose.model('Update', updateSchema)
