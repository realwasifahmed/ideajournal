# 06 — Drop / Revive Idea

## Archiving or Reactivating an Idea

**SCENARIO:** User decides an idea is no longer viable, or later reconsiders and wants to pursue it again.

---

## Part A — Dropping an Idea

### Step 1: Initiate Drop
- **USER** clicks the **"Drop Idea"** button.
- **SYSTEM** displays a **Confirmation Modal**:
  - Prompt: **"Why are you dropping this idea?"**
  - **Rich text input** for the reason (headings, paragraphs, lists)
  - **"Confirm Drop"** button
  - **"Cancel"** button

### Step 2: Confirm Drop
- **USER** writes the drop reason.
- **USER** clicks **"Confirm Drop"**.
- **SYSTEM** performs the following:
  - Changes status to **"dropped"**
  - Saves the drop reason
  - Records the drop date
- **SYSTEM** returns to the **Idea Detail Page**.
- **SYSTEM** displays the **Drop Banner** with the reason.
- **SYSTEM** shows the **"Revive Idea"** button.

---

## Part B — Reviving an Idea

### Step 3: Initiate Revival
**IF** the **USER** clicks **"Revive Idea"**:

| Step | Action |
|------|--------|
| 3.1 | **SYSTEM** changes status back to **"active"** |
| 3.2 | **SYSTEM** clears the drop reason |
| 3.3 | **SYSTEM** clears the drop date |
| 3.4 | **SYSTEM** hides the **Drop Banner** |
| 3.5 | **SYSTEM** displays success message: **"Idea revived"** |

---

### Outcome
- **Dropped:** Idea is archived with a documented reason for future reference.
- **Revived:** Idea is restored to active status with a clean slate.