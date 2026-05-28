const multer = require('multer')
const path = require('path')

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Use originalUrl + fieldname to detect the route since req.path is relative to router mount
    const url = req.originalUrl || req.url || ''
    // Check fieldname first for profile avatar uploads (fieldname is 'avatar' on /api/auth/me)
    if (file.fieldname === 'avatar' || url.includes('/avatars')) {
      cb(null, 'uploads/avatars/')
    } else if (url.includes('/updates/') || url.includes('/update-images') || file.fieldname === 'images') {
      cb(null, 'uploads/updates/')
    } else if (url.includes('/ideas') || url.includes('/idea-cover') || file.fieldname === 'coverImage') {
      cb(null, 'uploads/ideas/')
    } else {
      cb(null, 'uploads/updates/')
    }
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9)
    const extension = path.extname(file.originalname)
    cb(null, file.fieldname + '-' + uniqueSuffix + extension)
  },
})

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp']
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true)
  } else {
    cb(new Error('Only JPEG, PNG, and WebP images are allowed'), false)
  }
}

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
})

module.exports = upload
