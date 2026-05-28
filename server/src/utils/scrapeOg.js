const axios = require('axios')
const cheerio = require('cheerio')

async function scrapeOg(url) {
  try {
    const response = await axios.get(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' },
      timeout: 5000,
      maxRedirects: 5,
    })

    const $ = cheerio.load(response.data)

    const ogData = {
      url,
      title:
        $('meta[property="og:title"]').attr('content') ||
        $('title').text() ||
        null,
      description:
        $('meta[property="og:description"]').attr('content') ||
        $('meta[name="description"]').attr('content') ||
        null,
      image:
        $('meta[property="og:image"]').attr('content') ||
        null,
      siteName:
        $('meta[property="og:site_name"]').attr('content') ||
        new URL(url).hostname ||
        null,
    }

    return ogData
  } catch {
    return null
  }
}

module.exports = { scrapeOg }
