# 04 — Idea Detail Page

## Viewing a Single Idea

**SCENARIO:** User opens an idea to read the full pitch, check metadata, and review the research timeline.

---

### Step 1: Page Load
- **USER** navigates to the **Idea Detail Page**.
- **SYSTEM** renders the **Idea Header**:
  - **Title**
  - **Status Badge** (color-coded)
  - **Category**

**Below the header, the SYSTEM displays:**

| Section | Content |
|---------|---------|
| Cover Image | Displayed if uploaded |
| Description | Rendered as a full article |
| Tags | List of associated tags |
| Custom Fields | Rendered as a key-value list |
| Action Buttons | **Edit** \| **Drop Idea** \| **Add Update** |

---

### Step 2: Dropped State (Conditional)

**IF** the idea status is **"dropped"**:

- **SYSTEM** displays the **Drop Banner**:
  - **"Dropped on [date]"**
  - **Drop Reason** (rendered as rich text)
  - **"Revive Idea"** button

---

### Step 3: Updates Timeline
- **SYSTEM** renders the **Updates Timeline** below the idea details:
  - **Vertical line** running down the center/left side
  - **"Post Update"** button positioned at the top

**Each Timeline Card displays:**

| Element | Detail |
|---------|--------|
| Update Title | Research milestone title |
| Date Posted | Timestamp of the update |
| Rich Content | Paragraphs, images, link preview cards |
| Image Gallery | Thumbnails if images were uploaded |
| Actions | **Edit** / **Delete** buttons |

- **Cards are sorted:** Newest at the **top**, oldest at the **bottom**.
- **Bottom of timeline** shows: **"Idea created on [date]"**

---

### Step 4: User Interaction
- **USER** scrolls through the timeline.
- **USER** reads update content and embedded link preview cards.

---

### Outcome
- **USER** has full visibility into the idea's origin, current status, metadata, and complete research history.