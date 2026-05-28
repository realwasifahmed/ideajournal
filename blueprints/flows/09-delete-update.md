# 09 — Delete Idea

## Permanently Removing an Idea

**SCENARIO:** User wants to completely erase an idea and its entire research history.

---

### Step 1: Initiate Deletion
- **USER** clicks **"Delete"** from either the **Dashboard** or the **Idea Detail Page**.
- **SYSTEM** displays a **Confirmation Modal**:
  - Warning: **"This will delete the idea and all its updates. Cannot undo."**
  - **"Delete Forever"** button
  - **"Cancel"** button

---

### Step 2: Confirm Deletion
- **USER** clicks **"Delete Forever"**.
- **SYSTEM** performs the following actions:
  - Deletes the **idea** from the database
  - Deletes **all associated updates**
  - Deletes **all associated images** from storage

---

### Step 3: Post-Deletion
- **SYSTEM** redirects to the **Dashboard**.
- **SYSTEM** displays success message: **"Idea deleted"**.

---

### Outcome
- The idea, its entire timeline, and all related media are permanently removed with no recovery option.