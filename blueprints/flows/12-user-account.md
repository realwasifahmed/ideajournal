# Flow 12: User Account Page

## Overview
A settings page where the logged-in user can view and update their profile information.

## Entry Points
- Clicking the user avatar/name in the app header dropdown
- Direct navigation to `/account`

## Screen: Account Page

### Layout
- Full-width page within AppLayout
- Max-width container (720px) centered
- Single column form layout

### Sections

#### 1. Page Header
- Title: "Account Settings"
- Subtitle: "Manage your profile information"

#### 2. Avatar Section
- Large circular avatar preview (80x80px)
- Shows current avatar or initials fallback
- "Change Avatar" button below
- Clicking opens file picker (JPEG/PNG/WebP, max 5MB)
- On select: shows preview immediately
- On save: uploads to backend, updates avatar

#### 3. Profile Form
- **Name** — text input, editable
  - Label: "Display Name"
  - Placeholder: "Your name"
  - Validation: required, max 50 chars
- **Email** — text input, disabled/read-only
  - Label: "Email Address"
  - Styled as disabled (grayed out, no focus ring)
  - Shows lock icon to indicate non-editable

#### 4. Actions
- "Save Changes" primary button
- "Cancel" secondary button (resets form to original values)
- Success toast on save
- Error banner on API failure

## States

### Loading
- Skeleton shimmer on avatar and form fields while fetching user data

### Empty / No Avatar
- Shows initials in a colored circle as fallback

### Editing
- Form fields track local state
- Save button disabled until changes detected
- Avatar preview updates immediately on file select

### Saving
- Save button shows spinner
- Form inputs disabled

### Success
- Toast notification: "Profile updated"
- Auth store user object updated
- Header avatar reflects new image

## Validation
- Name: required, trimmed, max 50 characters
- Avatar: image file only, max 5MB

## Navigation
- Back arrow returns to previous page (Dashboard)
- No breadcrumbs
