# 08 — Manage Update (Edit / Delete)

## Modifying or Removing Timeline Entries

**SCENARIO:** User needs to correct an update or remove outdated research from the timeline.

---

## Part A — Edit Update

### Step 1: Initiate Edit
- **USER** clicks the **"Edit"** button on a timeline card.
- **SYSTEM** opens the **Update Form** pre-filled with the existing data.

### Step 2: Make Changes
- **USER** modifies:
  - Title
  - Content (WYSIWYG editor)
  - Images (add new or remove existing)

### Step 3: Save Changes
- **USER** clicks **"Save Changes"**.
- **SYSTEM** re-scans the content for new URLs.
- **SYSTEM** updates link previews if URLs have changed.
- **SYSTEM** updates the timeline card in place.
- **SYSTEM** displays success message: **"Update edited"**.

---

## Part B — Delete Update

### Step 4: Initiate Delete
- **USER** clicks the **"Delete"** button on a timeline card.
- **SYSTEM** shows confirmation dialog: **"Delete this update?"**

### Step 5: Confirm Deletion
- **USER** confirms.
- **SYSTEM** removes the update from the timeline.
- **SYSTEM** permanently deletes associated images from storage.
- **SYSTEM** displays success message: **"Update deleted"**.

---

### Outcome
- **Edited:** Timeline reflects corrected or expanded research.
- **Deleted:** Timeline is cleaned of irrelevant or erroneous entries.