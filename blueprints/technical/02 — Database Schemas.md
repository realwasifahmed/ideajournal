MODEL: User

    SCHEMA: User
    FIELDS:
        email:
            type: String
            required: true
            unique: true
            lowercase: true
            trim: true
        
        password:
            type: String
            required: true
            minlength: 6
        
        createdAt:
            type: Date
            default: Date.now

    METHODS:
        comparePassword(candidatePassword):
            RETURN bcrypt.compare(candidatePassword, this.password)

    HOOKS:
        pre('save'):
            IF password is modified:
                HASH password with bcrypt (saltRounds: 10)

MODEL: Idea

    SCHEMA: Idea
    FIELDS:
        userId:
            type: ObjectId
            ref: 'User'
            required: true
            index: true
        
        title:
            type: String
            required: true
            trim: true
        
        slug:
            type: String
            required: true
            unique: true
            lowercase: true
        
        status:
            type: String
            enum: ['active', 'researching', 'dropped', 'paused']
            default: 'active'
            index: true
        
        category:
            type: String
            enum: ['SaaS', 'App', 'Service', 'Physical', 'Content', 'Other']
            required: true
        
        coverImage:
            type: String
            default: null
        
        description:
            type: Object    // TipTap JSON document
            required: true
        
        metadata:
            type: Map
            of: String      // EXTENSIBLE: any key-value pair
        
        dropReason:
            type: Object    // TipTap JSON document
            default: null
        
        droppedAt:
            type: Date
            default: null
        
        tags:
            type: [String]
            default: []
        
        createdAt:
            type: Date
            default: Date.now
        
        updatedAt:
            type: Date
            default: Date.now

    INDEXES:
        userId + status
        userId + category
        slug (unique)
        tags

    METHODS:
        generateSlug():
            BASE = slugify(this.title)
            SUFFIX = random string or timestamp
            this.slug = `${BASE}-${SUFFIX}`

    HOOKS:
        pre('save'):
            IF title is modified:
                REGENERATE slug
            SET updatedAt = Date.now

MODEL: Update

    SCHEMA: Update
    FIELDS:
        ideaId:
            type: ObjectId
            ref: 'Idea'
            required: true
            index: true
        
        userId:
            type: ObjectId
            ref: 'User'
            required: true
        
        title:
            type: String
            required: true
            trim: true
        
        content:
            type: Object    // TipTap JSON document
            required: true
        
        images:
            type: [String]  // local file paths
            default: []
        
        embeds:
            type: [{
                url: String
                title: String
                description: String
                image: String
                siteName: String
            }]
            default: []
        
        createdAt:
            type: Date
            default: Date.now

    INDEXES:
        ideaId + createdAt (DESC)

    HOOKS:
        pre('remove'):
            DELETE each image in this.images from disk

MODEL: LinkPreview

    SCHEMA: LinkPreview
    FIELDS:
        url:
            type: String
            required: true
            unique: true
            index: true
        
        title:
            type: String
            default: null
        
        description:
            type: String
            default: null
        
        image:
            type: String
            default: null
        
        siteName:
            type: String
            default: null
        
        favicon:
            type: String
            default: null
        
        fetchedAt:
            type: Date
            default: Date.now

    METHODS:
        isStale():
            RETURN (Date.now() - this.fetchedAt) > (7 * 24 * 60 * 60 * 1000)
            // 7 days cache expiry

