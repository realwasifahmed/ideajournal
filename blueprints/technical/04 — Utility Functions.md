extractUrlsFromJson

    FUNCTION extractUrlsFromJson(node):
    INITIALIZE urls = []
    
    IF node.type === 'text' AND node.text EXISTS:
        regex = /(https?:\/\/[^\s]+)/g
        matches = node.text.match(regex)
        IF matches:
            urls.push(...matches)
    
    IF node.content EXISTS AND Array.isArray(node.content):
        FOR EACH child IN node.content:
            urls.push(...extractUrlsFromJson(child))
    
    RETURN [...new Set(urls)]  // deduplicate

scrapeOg

    FUNCTION scrapeOg(url):
    TRY:
        response = axios.get(url, {
            headers: { 'User-Agent': 'Mozilla/5.0' },
            timeout: 5000,
            maxRedirects: 5
        })
        
        $ = cheerio.load(response.data)
        
        ogData = {
            url: url,
            title: null,
            description: null,
            image: null,
            siteName: null
        }
        
        // EXTRACT OG TAGS
        ogData.title = $('meta[property="og:title"]').attr('content')
            || $('title').text()
            || null
        
        ogData.description = $('meta[property="og:description"]').attr('content')
            || $('meta[name="description"]').attr('content')
            || null
        
        ogData.image = $('meta[property="og:image"]').attr('content')
            || null
        
        ogData.siteName = $('meta[property="og:site_name"]').attr('content')
            || new URL(url).hostname
            || null
        
        RETURN ogData
        
    CATCH error:
        RETURN null

