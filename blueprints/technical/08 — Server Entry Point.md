FILE: server.js

IMPORTS:
    express
    cors
    dotenv/config
    path
    connectDB from ./src/config/db.js

INITIALIZE:
    app = express()
    
MIDDLEWARE:
    app.use(cors())
    app.use(express.json())
    app.use('/uploads', express.static('uploads'))  // serve local images
    
ROUTES:
    app.use('/api/auth', authRoutes)
    app.use('/api/ideas', ideaRoutes)
    app.use('/api/updates', updateRoutes)  // or nested under ideas
    app.use('/api/upload', uploadRoutes)
    app.use('/api/preview', previewRoutes)

ERROR HANDLING:
    app.use((err, req, res, next) => {
        console.error(err.stack)
        res.status(500).json({ error: err.message || 'Something broke!' })
    })

START:
    PORT = process.env.PORT || 5000
    connectDB().then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`)
        })
    })