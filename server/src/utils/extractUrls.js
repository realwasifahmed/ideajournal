function extractUrlsFromJson(node) {
  const urls = []

  if (node.type === 'text' && node.text) {
    const regex = /(https?:\/\/[^\s]+)/g
    const matches = node.text.match(regex)
    if (matches) {
      urls.push(...matches)
    }
  }

  if (node.content && Array.isArray(node.content)) {
    for (const child of node.content) {
      urls.push(...extractUrlsFromJson(child))
    }
  }

  return [...new Set(urls)]
}

module.exports = { extractUrlsFromJson }
