ROUTE: Authentication (/api/auth)

    POST /api/auth/register
    CONTROLLER: register(req, res)
        INPUT: { email, password }
        
        VALIDATE:
            email is valid format
            password length >= 6
        
        CHECK:
            User.exists({ email: req.body.email })
            IF true: RETURN 409 Conflict
        
        CREATE:
            user = new User({ email, password })
            user.save()
        
        GENERATE:
            token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' })
        
        RETURN:
            201 Created
            { token, user: { id, email } }

        POST /api/auth/login
            CONTROLLER: login(req, res)
                INPUT: { email, password }
                
                FIND:
                    user = User.findOne({ email })
                    IF NOT FOUND: RETURN 401 Unauthorized
                
                VERIFY:
                    isMatch = user.comparePassword(password)
                    IF NOT isMatch: RETURN 401 Unauthorized
                
                GENERATE:
                    token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: '7d' })
                
                RETURN:
                    200 OK
                    { token, user: { id, email } }

        GET /api/auth/me
            MIDDLEWARE: verifyToken
            CONTROLLER: getMe(req, res)
                FIND:
                    user = User.findById(req.userId).select('-password')
                
                RETURN:
                    200 OK
                    { user }

ROUTE: Ideas (/api/ideas)

    MIDDLEWARE: verifyToken (all routes)

POST /api/ideas
    CONTROLLER: createIdea(req, res)
        INPUT:
            title: String
            category: String
            description: Object (TipTap JSON)
            tags: [String] (optional)
            metadata: Object (optional)
            coverImage: File (optional, via multer)
        
        IF coverImage uploaded:
            SAVE to /uploads/ideas/
            SET coverImage = "/uploads/ideas/filename.jpg"
        
        CREATE:
            idea = new Idea({
                userId: req.userId,
                title: req.body.title,
                category: req.body.category,
                description: req.body.description,
                tags: req.body.tags || [],
                metadata: req.body.metadata || {},
                coverImage: coverImagePath,
                status: 'active'
            })
            idea.generateSlug()
            idea.save()
        
        RETURN:
            201 Created
            { idea }

GET /api/ideas
    CONTROLLER: listIdeas(req, res)
        QUERY PARAMS:
            status: String (optional)
            category: String (optional)
            search: String (optional, title search)
        
        BUILD query:
            baseQuery = { userId: req.userId }
            IF status: baseQuery.status = status
            IF category: baseQuery.category = category
            IF search: baseQuery.title = { $regex: search, $options: 'i' }
        
        FIND:
            ideas = Idea.find(baseQuery)
                .sort({ updatedAt: -1 })
                .select('-description')  // exclude heavy content for list
        
        RETURN:
            200 OK
            { ideas, count: ideas.length }

GET /api/ideas/:slug
    CONTROLLER: getIdea(req, res)
        FIND:
            idea = Idea.findOne({ slug: req.params.slug, userId: req.userId })
        
        IF NOT FOUND: RETURN 404 Not Found
        
        COUNT:
            updatesCount = Update.countDocuments({ ideaId: idea._id })
        
        RETURN:
            200 OK
            { idea, updatesCount }

PUT /api/ideas/:id
    CONTROLLER: updateIdea(req, res)
        INPUT: any updatable fields
        
        FIND:
            idea = Idea.findOne({ _id: req.params.id, userId: req.userId })
        
        IF NOT FOUND: RETURN 404
        
        IF new coverImage uploaded:
            DELETE old coverImage from disk
            SAVE new coverImage
            SET idea.coverImage = newPath
        
        UPDATE fields from req.body
        idea.save()
        
        RETURN:
            200 OK
            { idea }

    POST /api/ideas/:id/drop
        CONTROLLER: dropIdea(req, res)
            INPUT: { dropReason } (TipTap JSON)
            
            FIND:
                idea = Idea.findOne({ _id: req.params.id, userId: req.userId })
            
            SET:
                idea.status = 'dropped'
                idea.dropReason = req.body.dropReason
                idea.droppedAt = Date.now()
            
            idea.save()
            
            RETURN:
                200 OK
                { idea }

    POST /api/ideas/:id/undrop
        CONTROLLER: undropIdea(req, res)
            FIND:
                idea = Idea.findOne({ _id: req.params.id, userId: req.userId })
            
            SET:
                idea.status = 'active'
                idea.dropReason = null
                idea.droppedAt = null
            
            idea.save()
            
            RETURN:
                200 OK
                { idea }

    DELETE /api/ideas/:id
        CONTROLLER: deleteIdea(req, res)
            FIND:
                idea = Idea.findOne({ _id: req.params.id, userId: req.userId })
            
            // CASCADE DELETE
            FIND updates = Update.find({ ideaId: idea._id })
            FOR EACH update:
                FOR EACH image in update.images:
                    DELETE image from disk
                update.remove()
            
            IF idea.coverImage:
                DELETE idea.coverImage from disk
            
            idea.remove()
            
            RETURN:
                200 OK
                { message: 'Idea deleted' }

    ROUTE: Updates (/api/ideas/:ideaId/updates)

    MIDDLEWARE: verifyToken (all routes)

    POST /api/ideas/:ideaId/updates
        CONTROLLER: createUpdate(req, res)
            INPUT:
                title: String
                content: Object (TipTap JSON)
                images: [File] (optional, via multer array)
            
            VERIFY:
                idea = Idea.findOne({ _id: req.params.ideaId, userId: req.userId })
                IF NOT FOUND: RETURN 404
            
            // HANDLE IMAGES
            imagePaths = []
            IF images uploaded:
                FOR EACH image:
                    SAVE to /uploads/updates/
                    ADD "/uploads/updates/filename.jpg" to imagePaths
            
            // EXTRACT URLS & FETCH PREVIEWS
            urls = extractUrlsFromJson(req.body.content)
            embeds = []
            
            FOR EACH url in urls:
                preview = LinkPreview.findOne({ url })
                
                IF preview AND NOT preview.isStale():
                    embeds.push(preview)
                ELSE:
                    // SCRAPE OG TAGS
                    ogData = scrapeOg(url)
                    IF ogData:
                        LinkPreview.findOneAndUpdate(
                            { url },
                            { ...ogData, fetchedAt: Date.now() },
                            { upsert: true, new: true }
                        )
                        embeds.push(ogData)
            
            CREATE:
                update = new Update({
                    ideaId: req.params.ideaId,
                    userId: req.userId,
                    title: req.body.title,
                    content: req.body.content,
                    images: imagePaths,
                    embeds: embeds
                })
                update.save()
            
            RETURN:
                201 Created
                { update }

    GET /api/ideas/:ideaId/updates
        CONTROLLER: listUpdates(req, res)
            VERIFY:
                idea = Idea.findOne({ _id: req.params.ideaId, userId: req.userId })
                IF NOT FOUND: RETURN 404
            
            FIND:
                updates = Update.find({ ideaId: req.params.ideaId })
                    .sort({ createdAt: -1 })
            
            RETURN:
                200 OK
                { updates }

    PUT /api/updates/:id
        CONTROLLER: updateUpdate(req, res)
            FIND:
                update = Update.findOne({ _id: req.params.id, userId: req.userId })
            
            IF NOT FOUND: RETURN 404
            
            // HANDLE NEW IMAGES
            IF new images uploaded:
                SAVE new images
                ADD paths to update.images
            
            // HANDLE REMOVED IMAGES
            IF req.body.removedImages:
                FOR EACH path in req.body.removedImages:
                    DELETE from disk
                    REMOVE from update.images
            
            // RE-SCAN URLS IF CONTENT CHANGED
            IF req.body.content:
                newUrls = extractUrlsFromJson(req.body.content)
                existingUrls = update.embeds.map(e => e.url)
                
                urlsToFetch = newUrls.filter(url => !existingUrls.includes(url))
                
                FOR EACH url in urlsToFetch:
                    preview = LinkPreview.findOne({ url })
                    IF preview AND NOT preview.isStale():
                        update.embeds.push(preview)
                    ELSE:
                        ogData = scrapeOg(url)
                        IF ogData:
                            LinkPreview.findOneAndUpdate(
                                { url },
                                { ...ogData, fetchedAt: Date.now() },
                                { upsert: true, new: true }
                            )
                            update.embeds.push(ogData)
            
            UPDATE:
                update.title = req.body.title || update.title
                update.content = req.body.content || update.content
            
            update.save()
            
            RETURN:
                200 OK
                { update }

    DELETE /api/updates/:id
        CONTROLLER: deleteUpdate(req, res)
            FIND:
                update = Update.findOne({ _id: req.params.id, userId: req.userId })
            
            IF NOT FOUND: RETURN 404
            
            // CLEANUP IMAGES
            FOR EACH image in update.images:
                DELETE image from disk
            
            update.remove()
            
            RETURN:
                200 OK
                { message: 'Update deleted' }

ROUTE: Upload (/api/upload)

    MIDDLEWARE: verifyToken (all routes)

    POST /api/upload/idea-cover
        MIDDLEWARE: multer.single('image')
        CONTROLLER: uploadIdeaCover(req, res)
            IF NOT req.file:
                RETURN 400 Bad Request
            
            RETURN:
                200 OK
                { url: `/uploads/ideas/${req.file.filename}` }

    POST /api/upload/update-images
        MIDDLEWARE: multer.array('images', 10)
        CONTROLLER: uploadUpdateImages(req, res)
            IF NOT req.files OR req.files.length === 0:
                RETURN 400 Bad Request
            
            urls = req.files.map(file => `/uploads/updates/${file.filename}`)
            
            RETURN:
                200 OK
                { urls }

ROUTE: Link Preview (/api/preview)

    POST /api/preview
    CONTROLLER: getPreview(req, res)
        INPUT: { url }
        
        // CHECK CACHE
        cached = LinkPreview.findOne({ url })
        
        IF cached AND NOT cached.isStale():
            RETURN 200 OK { preview: cached }
        
        // SCRAPE
        ogData = scrapeOg(req.body.url)
        
        IF NOT ogData:
            RETURN 422 Unprocessable Entity
        
        // SAVE TO CACHE
        preview = LinkPreview.findOneAndUpdate(
            { url: req.body.url },
            { ...ogData, fetchedAt: Date.now() },
            { upsert: true, new: true }
        )
        
        RETURN:
            200 OK
            { preview }