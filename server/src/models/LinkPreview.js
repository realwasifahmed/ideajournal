const mongoose = require('mongoose')

const linkPreviewSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
    unique: true,
    index: true,
  },
  title: {
    type: String,
    default: null,
  },
  description: {
    type: String,
    default: null,
  },
  image: {
    type: String,
    default: null,
  },
  siteName: {
    type: String,
    default: null,
  },
  favicon: {
    type: String,
    default: null,
  },
  fetchedAt: {
    type: Date,
    default: Date.now,
  },
})

linkPreviewSchema.methods.isStale = function () {
  const oneWeek = 7 * 24 * 60 * 60 * 1000
  return Date.now() - this.fetchedAt > oneWeek
}

module.exports = mongoose.model('LinkPreview', linkPreviewSchema)
