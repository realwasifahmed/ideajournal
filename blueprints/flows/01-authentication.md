# 01 — Authentication Flow

## Login / Register

**SCENARIO:** User opens the app for the first time or returns to access their ideas.

---

### Step 1: App Entry
- **USER** opens the application.
- **SYSTEM** displays the **Login Screen**.

---

### Step 2: Account Check

**IF** the **USER** does not have an account:

| Step | Actor | Action |
|------|-------|--------|
| 2.1 | **USER** | Clicks **"Create Account"** |
| 2.2 | **USER** | Enters **email** and **password** |
| 2.3 | **SYSTEM** | Validates the input fields |
| 2.4 | **SYSTEM** | Creates a new account |
| 2.5 | **SYSTEM** | Automatically logs the **USER** in |
| 2.6 | **SYSTEM** | Redirects to the **Dashboard** |

**ELSE** (the **USER** already has an account):

| Step | Actor | Action |
|------|-------|--------|
| 2.1 | **USER** | Enters **email** and **password** |
| 2.2 | **SYSTEM** | Validates the provided credentials |
| 2.3 | **SYSTEM** | Logs the **USER** in |
| 2.4 | **SYSTEM** | Redirects to the **Dashboard** |

---

### Outcome
- **USER** is now authenticated and viewing the **Dashboard**.