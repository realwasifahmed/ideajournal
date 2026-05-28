# 03 — Create New Idea

## Idea Entry Form

**SCENARIO:** User wants to document a new startup idea or project concept.

---

### Step 1: Initiate Creation
- **USER** clicks the **"New Idea"** button.
- **SYSTEM** opens the **Idea Creation Form**.

---

### Step 2: Form Fields
The **SYSTEM** presents the following inputs:

| Field | Type | Details |
|-------|------|---------|
| Title | Text Input | Idea name |
| Category | Dropdown | `SaaS`, `App`, `Service`, `Physical`, `Content`, `Other` |
| Cover Image | File Upload | Optional |
| Description | WYSIWYG Editor | Headings, paragraphs, lists, images, quotes |
| Tags | Text Input | Comma-separated values |

---

### Step 3: Custom Fields Section
- **USER** clicks **"Add Field"**.
- **SYSTEM** displays:
  - **Field Name** input
  - **Value** input
- **USER** fills both inputs.
- **USER** clicks **"Save Field"**.
- **SYSTEM** adds the field to the visible list.
- **USER** may repeat to add more fields or remove existing ones.

---

### Step 4: Save Idea
- **USER** fills out the form.
- **USER** clicks **"Save Idea"**.
- **SYSTEM** validates required fields:
  - **Title** (required)
  - **Description** (required)
- **SYSTEM** saves the idea to the database.
- **SYSTEM** redirects to the **Idea Detail Page**.
- **SYSTEM** displays success message: **"Idea created"**.

---

### Outcome
- **USER** is now viewing the newly created idea with its full detail page and empty timeline.