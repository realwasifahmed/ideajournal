verifyToken

    FUNCTION verifyToken(req, res, next):
    header = req.headers.authorization
    
    IF NOT header OR NOT header.startsWith('Bearer '):
        RETURN 401 Unauthorized
    
    token = header.split(' ')[1]
    
    TRY:
        decoded = jwt.verify(token, JWT_SECRET)
        req.userId = decoded.userId
        next()
    
    CATCH error:
        RETURN 401 Unauthorized

Multer Configuration

    CONFIGURATION multer:
    storage = diskStorage({
        destination: (req, file, cb) => {
            IF req.path.includes('ideas'):
                cb(null, 'uploads/ideas/')
            ELSE:
                cb(null, 'uploads/updates/')
        },
        filename: (req, file, cb) => {
            uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9)
            extension = path.extname(file.originalname)
            cb(null, file.fieldname + '-' + uniqueSuffix + extension)
        }
    })
    
    fileFilter: (req, file, cb) => {
        allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
        IF allowedTypes.includes(file.mimetype):
            cb(null, true)
        ELSE:
            cb(new Error('Only images are allowed'), false)
    }
    
    limits: {
        fileSize: 5 * 1024 * 1024  // 5MB
    }

