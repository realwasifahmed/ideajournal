# 02 — Dashboard View

## Landing & Overview

**SCENARIO:** User arrives at the main hub after logging in.

---

### Step 1: Dashboard Load
- **USER** lands on the **Dashboard**.
- **SYSTEM** displays the **Stats Bar** at the top:
  - **Total Ideas:** `[count]`
  - **Active:** `[count]`
  - **Researching:** `[count]`
  - **Dropped:** `[count]`

---

### Step 2: Filters & Idea Grid
- **SYSTEM** renders **Filter Tabs**: `All` | `Active` | `Researching` | `Dropped` | `Paused`
- **SYSTEM** displays a **Grid of Idea Cards**.

**Each Idea Card shows:**
| Element | Detail |
|---------|--------|
| Title | Idea name |
| Status Badge | Color-coded label |
| Category | Idea category |
| Cover Image | Displayed if uploaded |
| Last Updated | Date of last activity |
| Update Count | Number of timeline updates |

---

### Step 3: User Interactions

| Action | Actor | Result |
|--------|-------|--------|
| Filter Ideas | **USER** clicks a **Filter Tab** | **SYSTEM** filters cards by selected status |
| Create New Idea | **USER** clicks **"New Idea"** | **SYSTEM** opens the **New Idea Form** |
| View Idea Detail | **USER** clicks an **Idea Card** | **SYSTEM** navigates to the **Idea Detail Page** |

---

### Outcome
- **USER** can browse, filter, and access any idea from a single screen.