# 05 — Edit Idea

## Modifying an Existing Idea

**SCENARIO:** User wants to refine the pitch, update metadata, or shift the idea's status.

---

### Step 1: Initiate Edit
- **USER** clicks the **"Edit"** button on the **Idea Detail Page**.
- **SYSTEM** opens the **Edit Form** pre-filled with the idea's current data.

---

### Step 2: Editable Fields
The **SYSTEM** allows modification of:

| Field | Action |
|-------|--------|
| Title | Update text |
| Category | Re-select from dropdown |
| Cover Image | Replace with new file or remove existing |
| Description | Edit in WYSIWYG editor |
| Tags | Modify comma-separated values |
| Custom Fields | Add new, edit existing, or remove |
| Status | Switch between `Active` / `Researching` / `Paused` |

---

### Step 3: Custom Fields Management
- **USER** may add new custom fields via **"Add Field"**.
- **USER** may edit values of existing fields.
- **USER** may remove fields no longer needed.

---

### Step 4: Save Changes
- **USER** makes desired changes.
- **USER** clicks **"Save Changes"**.
- **SYSTEM** validates and updates the idea.
- **SYSTEM** returns to the **Idea Detail Page**.
- **SYSTEM** displays success message: **"Idea updated"**.

---

### Outcome
- **USER** sees the refreshed idea page with all modifications applied.