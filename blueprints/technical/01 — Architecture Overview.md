PROJECT: idea-journal

STACK:
    CLIENT: React + Vite + Tailwind CSS + TipTap Editor
    STATE: Zustand
    SERVER: Node.js + Express
    DATABASE: MongoDB + Mongoose
    AUTH: JWT (jsonwebtoken)
    IMAGES: Multer (local disk storage)
    OG SCRAPE: Axios + Cheerio
    CONTENT FORMAT: TipTap JSON (ProseMirror document)

FOLDER STRUCTURE:
    /client
        /src
            /components
                /ui           → Button, Input, Badge, Card, Modal
                /editor       → TipTapEditor, EmbedCard, ImageUploadButton
                /timeline     → Timeline, TimelineCard
                /ideas        → IdeaCard, IdeaForm, IdeaDetail, MetadataEditor
            /pages
                Dashboard.jsx
                IdeaPage.jsx
                NewIdea.jsx
                EditIdea.jsx
            /store
                authStore.js
                ideaStore.js
            /utils
                extractUrlsFromJson.js
                jsonToHtml.js
    /server
        /src
            /config
                db.js
                multer.js
            /models
                User.js
                Idea.js
                Update.js
                LinkPreview.js
            /routes
                auth.js
                ideas.js
                updates.js
                upload.js
                preview.js
            /middleware
                auth.js
            /utils
                extractUrls.js
                scrapeOg.js
        /uploads
            /ideas
            /updates
        server.js
    /blueprints
        /flows
        /technical
        /assets