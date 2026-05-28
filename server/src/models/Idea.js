const mongoose = require('mongoose')

function generateSlug(title) {
  const base = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  const suffix = Date.now().toString(36) + Math.random().toString(36).slice(2, 5)
  return `${base}-${suffix}`
}

const ideaSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  slug: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  status: {
    type: String,
    enum: ['active', 'researching', 'dropped', 'paused'],
    default: 'active',
    index: true,
  },
  category: {
    type: String,
    enum: ['SaaS', 'App', 'Service', 'Physical', 'Content', 'Other'],
    required: [true, 'Category is required'],
  },
  coverImage: {
    type: String,
    default: null,
  },
  description: {
    type: Object,
    required: [true, 'Description is required'],
  },
  metadata: {
    type: Map,
    of: String,
    default: {},
  },
  dropReason: {
    type: Object,
    default: null,
  },
  droppedAt: {
    type: Date,
    default: null,
  },
  tags: {
    type: [String],
    default: [],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
})

ideaSchema.index({ userId: 1, status: 1 })
ideaSchema.index({ userId: 1, category: 1 })
ideaSchema.index({ tags: 1 })

ideaSchema.pre('validate', function () {
  if (!this.slug) {
    this.slug = generateSlug(this.title)
  }
})

ideaSchema.pre('save', function () {
  if (this.isModified('title')) {
    this.slug = generateSlug(this.title)
  }
  this.updatedAt = Date.now()
})

module.exports = mongoose.model('Idea', ideaSchema)
