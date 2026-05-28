# 07 — Post Update (Timeline)

## Logging Research Progress

**SCENARIO:** User wants to record research findings, insights, or milestones on an idea's timeline.

---

### Step 1: Initiate Update
- **USER** clicks the **"Post Update"** button on the **Idea Detail Page**.
- **SYSTEM** opens the **Update Form**.

---

### Step 2: Form Fields
The **SYSTEM** presents:

| Field | Type | Example |
|-------|------|---------|
| Title | Text Input | `"Day 3: Competitor Research"` |
| Content | WYSIWYG Editor | Paragraphs, headings, lists, images |

---

### Step 3: Image Upload Section
- **USER** clicks **"Add Images"**.
- **SYSTEM** opens the file picker.
- **USER** selects images from their device.
- **SYSTEM** displays image thumbnails in the form.
- **USER** may remove any image before posting.

---

### Step 4: Link Auto-Embed (Conditional)

**IF** the **USER** pastes or types any URL in the content:

| Step | Action |
|------|--------|
| 4.1 | **SYSTEM** auto-detects the URL |
| 4.2 | **SYSTEM** fetches link preview metadata (title, description, image, site name) |
| 4.3 | **SYSTEM** renders a preview card inside the editor |
| 4.4 | **SYSTEM** saves preview data with the update |

---

### Step 5: Publish Update
- **USER** clicks **"Post Update"**.
- **SYSTEM** saves the update to the database.
- **SYSTEM** adds the new update card to the **top of the timeline**.
- **SYSTEM** clears the form.
- **SYSTEM** displays success message: **"Update posted"**.

---

### Outcome
- The **Idea Detail Page** now shows the new update card at the top of the vertical timeline, ready for the user to continue scrolling through their research history.