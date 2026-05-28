# Technical: User Account Page

## Backend

### Model Changes: User
Add fields to existing User schema:

```
name: String
  - default: null
  - trim: true
  - maxlength: 50

avatar: String
  - default: null
  - stores path to uploaded image: "/uploads/avatars/filename.jpg"
```

### API Routes

#### GET /api/auth/me
Already exists. Returns user object including `name` and `avatar`.

#### PUT /api/auth/me
Update current user's profile.

```
MIDDLEWARE: verifyToken, multer.single('avatar')

INPUT:
  name: String (optional)
  avatar: File (optional, via multer)

PROCESS:
  1. Find user by req.userId
  2. If avatar uploaded:
       - Delete old avatar from disk if exists
       - Save new avatar to /uploads/avatars/
       - Set user.avatar = "/uploads/avatars/filename.jpg"
  3. If name provided:
       - Trim and validate length <= 50
       - Set user.name = name
  4. Save user

RETURN:
  200 OK
  { user: { id, email, name, avatar, createdAt } }

ERRORS:
  404 — User not found
  400 — Name too long
```

### Multer Config Update
Add `/avatars` destination to multer storage:

```js
destination: (req, file, cb) => {
  const url = req.originalUrl || req.url || ''
  if (url.includes('/avatars') || url.includes('/avatar')) {
    cb(null, 'uploads/avatars/')
  } else if (url.includes('/updates/') || url.includes('/update-images')) {
    cb(null, 'uploads/updates/')
  } else if (url.includes('/ideas') || url.includes('/idea-cover')) {
    cb(null, 'uploads/ideas/')
  } else {
    cb(null, 'uploads/updates/')
  }
}
```

### Static File Serving
Add `/uploads/avatars` to express.static in server.js.

## Frontend

### Route
`/account` — protected route under AppLayout

### Page Component
`client/src/pages/AccountPage.jsx`

### State (local)
```
name: string           — controlled input
avatarFile: File|null   — selected file for upload
avatarPreview: string|null — object URL for preview
isLoading: boolean      — form submission
isDirty: boolean        — changes detected
error: string|null      — API error
success: boolean        — show success state
```

### Data Flow
1. Mount: read `user` from authStore
2. Populate `name` from `user.name` (or empty string)
3. Show avatar from `user.avatar` (or initials fallback)
4. On name change: set isDirty = true
5. On avatar select: create object URL preview, set isDirty = true
6. On submit: build FormData with name and/or avatarFile
7. Call `authStore.updateProfile(formData)`
8. On success: authStore user updated, success toast shown
9. On error: error banner shown

### Avatar Component
Reusable avatar display:
- If `avatar` URL exists: show `<img>` in circular container
- Else: show initials (first letter of name or email) in colored circle
- Size prop: sm (32px), md (48px), lg (80px)

### API Client
No changes needed. Uses existing `api` instance with auth interceptor.

### Auth Store Update
Add action:
```js
updateProfile: async (formData) => {
  const { data } = await api.put('/auth/me', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
  set({ user: data.user })
}
```

### Zustand Store Shape Update
```js
user: {
  id: string
  email: string
  name: string|null
  avatar: string|null
  createdAt: string
}
```
