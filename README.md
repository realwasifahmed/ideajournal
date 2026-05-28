# Idea Journal

A personal workspace for entrepreneurs and creators to document, track, and research startup ideas. Every idea gets its own rich timeline — notes, research, milestones, and the real reasons you pivoted or dropped it.

---

## Why I Built This

I needed a single place to see my progress on every idea I ever had. Not just the ones that worked — especially the ones that didn't.

- **Why did I drop that idea?** — Was it the market, the timing, or just me?
- **What research did I do?** — Links, notes, competitor analysis, all in one timeline.
- **Why didn't I pursue that other idea?** — Documented with context, not just forgotten.
- **What did I learn?** — Every drop, every revive, every pivot is a lesson.

Most idea trackers treat "dropped" as deleted. I treat it as data. The archive feature forces you to write down *why* you're walking away — so when you come back six months later, you remember exactly what the blocker was.

### Future Plans

The end goal is to integrate AI to analyze my own thinking patterns:

- **Drop pattern analysis** — "You tend to drop SaaS ideas after 3 weeks of research. Here's why."
- **Research gap detection** — "You researched competitors but never talked to potential customers."
- **Idea resurrection scoring** — "This dropped idea scores 8/10 on revival potential based on market changes since you archived it."

The data structure is already built for this — every idea has structured status history, rich-text research notes, tagged metadata, and a full chronological timeline.

---

## Features

| Feature | Description |
|---------|-------------|
| **Rich Idea Editor** | TipTap-powered editor with formatting, images, tables, embeds, and link previews |
| **Cover Images** | Upload a cover image for each idea |
| **Custom Metadata** | Add any key-value fields (target audience, MRR goal, tech stack, etc.) |
| **Tags** | Organize ideas with comma-separated tags |
| **Timeline / Updates** | Post research updates, milestones, and notes on every idea |
| **Archive with Reason** | Drop an idea and document why — creates a system timeline entry |
| **Revive** | Bring an archived idea back with a documented reason |
| **Status Tracking** | Active, Researching, Paused, or Dropped |
| **Dashboard Stats** | See counts at a glance |
| **Filter & Search** | Filter by status, search by title |
| **Account Settings** | Update display name and avatar |
| **Onboarding Tour** | Guided walkthrough of every feature, resumable across sessions |
| **Link Previews** | Paste a URL in any editor — OG metadata is scraped and cached |
| **Image Uploads** | Upload images for idea covers and timeline updates |

---

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Frontend** | React 18 + Vite + Tailwind CSS |
| **State Management** | Zustand |
| **Routing** | React Router |
| **Rich Text Editor** | TipTap (ProseMirror-based) |
| **Icons** | Lucide React |
| **Onboarding** | Driver.js |
| **Backend** | Node.js + Express |
| **Database** | MongoDB + Mongoose |
| **Authentication** | JWT (jsonwebtoken) + bcryptjs |
| **Image Uploads** | Multer (local disk storage) |
| **OG Scraping** | Axios + Cheerio |

---

## Project Structure

```
IdeaJournal/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/         # Button, Input, Badge, etc.
│   │   │   ├── editor/     # TipTapEditor, Toolbar, Content renderer
│   │   │   ├── timeline/   # Timeline, TimelineCard
│   │   │   ├── ideas/      # IdeaCard, MetadataEditor
│   │   │   └── onboarding/ # Tour config and hooks
│   │   ├── pages/          # Dashboard, IdeaDetail, NewIdea, EditIdea, Account, Auth
│   │   ├── store/          # authStore.js, ideaStore.js
│   │   └── lib/            # API client
│   ├── Dockerfile
│   └── nginx.conf
│
├── server/                 # Express backend
│   ├── src/
│   │   ├── config/         # DB connection, Multer config
│   │   ├── models/         # User, Idea, Update, LinkPreview
│   │   ├── routes/         # auth, ideas, updates, upload, preview
│   │   ├── middleware/     # JWT verification
│   │   └── utils/          # URL extraction, OG scraping
│   ├── uploads/            # ideas/, updates/, avatars/
│   ├── Dockerfile
│   └── server.js
│
├── docker-compose.yml
├── blueprints/             # Design system, flows, technical specs
└── README.md
```

---

## Running Locally (npm)

### Prerequisites

- Node.js 20+
- MongoDB running locally (or use MongoDB Atlas)

### 1. Clone and install dependencies

```bash
git clone <repo-url>
cd IdeaJournal

# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

### 2. Environment variables

**Server** — create `server/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/idea-journal
JWT_SECRET=your-super-secret-jwt-key-change-in-production
NODE_ENV=development
```

**Client** — create `client/.env` (optional, has sensible defaults):

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB

Make sure MongoDB is running on port 27017:

```bash
# Windows (if installed as service)
net start MongoDB

# macOS/Linux
mongod --dbpath /path/to/data
```

### 4. Start the backend

```bash
cd server
npm run dev      # uses nodemon for auto-restart
```

Server runs on `http://localhost:5000`

### 5. Start the frontend

```bash
cd client
npm run dev      # Vite dev server
```

Client runs on `http://localhost:5173`

The Vite dev proxy is already configured — `/api` and `/uploads` requests are forwarded to the backend automatically.

---

## Running with Docker

### Prerequisites

- Docker
- Docker Compose

### 1. Set JWT secret

```bash
export JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

On Windows PowerShell:
```powershell
$env:JWT_SECRET="your-super-secret-jwt-key-change-in-production"
```

### 2. Build and start everything

```bash
docker-compose up --build
```

Or detached:
```bash
docker-compose up -d --build
```

This starts three containers:

| Service | Port | Description |
|---------|------|-------------|
| `mongodb` | 27017 | MongoDB database |
| `server` | 5000 | Express API |
| `client` | 80 | Nginx + React build |

Access the app at `http://localhost`

### 3. Stop

```bash
docker-compose down
```

To remove volumes (deletes database data and uploads):
```bash
docker-compose down -v
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Get current user |
| PUT | `/api/auth/me` | Update profile (name, avatar) |
| POST | `/api/auth/onboarding` | Save onboarding step progress |

### Ideas
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ideas` | Create idea |
| GET | `/api/ideas` | List ideas (with filters) |
| GET | `/api/ideas/:slug` | Get single idea |
| PUT | `/api/ideas/:id` | Update idea |
| POST | `/api/ideas/:id/drop` | Archive idea |
| POST | `/api/ideas/:id/undrop` | Revive idea |
| DELETE | `/api/ideas/:id` | Delete idea (cascade) |

### Updates (Timeline)
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ideas/:ideaId/updates` | Create update |
| GET | `/api/ideas/:ideaId/updates` | List updates |
| PUT | `/api/updates/:id` | Edit update |
| DELETE | `/api/updates/:id` | Delete update |

### Uploads
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload/idea-cover` | Upload cover image |
| POST | `/api/upload/update-images` | Upload update images |

### Link Preview
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/preview` | Fetch OG metadata for a URL |

---

## Environment Variables

### Server
| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | 5000 | Server port |
| `MONGODB_URI` | — | MongoDB connection string |
| `JWT_SECRET` | — | Secret for JWT signing |
| `NODE_ENV` | development | Environment mode |

### Client
| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_URL` | http://localhost:5000/api | Backend API base URL |

---

## Design Decisions

- **TipTap JSON over HTML** — Content is stored as ProseMirror JSON, rendered to HTML on the client. This preserves structure and makes link extraction trivial.
- **Local disk storage for images** — Simple, fast, no external dependencies. Multer handles validation (images only, 5MB max).
- **Link preview caching** — OG data is cached for 7 days in MongoDB to avoid re-scraping.
- **Onboarding in localStorage + MongoDB** — localStorage is the fast source of truth; MongoDB syncs in the background for cross-device resume.
- **No teams/sharing** — Intentionally single-user. The focus is on personal idea tracking, not collaboration.

---

## License

MIT
