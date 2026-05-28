# 11 — Complete User Journey

## End-to-End Scenario: Researching a Startup Idea

**SCENARIO:** A user goes from initial concept to archived idea to potential revival — the full lifecycle of an idea in Idea Journal.

---

## Phase 1: Getting Started

| Step | Actor | Action |
|------|-------|--------|
| 1.1 | **USER** | Opens **Idea Journal** |
| 1.2 | **SYSTEM** | Shows **Login Screen** |
| 1.3 | **USER** | Logs in with credentials |
| 1.4 | **SYSTEM** | Displays **Dashboard** (empty or with existing ideas) |

---

## Phase 2: Creating the Idea

| Step | Actor | Action |
|------|-------|--------|
| 2.1 | **USER** | Clicks **"New Idea"** |
| 2.2 | **SYSTEM** | Opens the **Idea Form** |
| 2.3 | **USER** | Enters **Title**: `"AI Plant Waterer"` |
| 2.4 | **USER** | Selects **Category**: `Physical` |
| 2.5 | **USER** | Writes **Description** in WYSIWYG editor: &lt;br&gt; `"The Problem: People forget to water plants...`&lt;br&gt;`The Solution: A small AI camera that detects soil moisture...`&lt;br&gt;`Target Market: Urban apartment dwellers..."` |
| 2.6 | **USER** | Adds **Tags**: `AI, IoT, Hardware` |
| 2.7 | **USER** | Adds **Custom Fields**: |
| | | • `"Estimated Cost"` = `"$2,000"` |
| | | • `"Competitor"` = `"None found yet"` |
| 2.8 | **USER** | Clicks **"Save Idea"** |
| 2.9 | **SYSTEM** | Redirects to **Idea Detail Page** |

---

## Phase 3: First Research Update

| Step | Actor | Action |
|------|-------|--------|
| 3.1 | **USER** | Clicks **"Post Update"** |
| 3.2 | **SYSTEM** | Opens **Update Form** |
| 3.3 | **USER** | Enters **Title**: `"Day 1: Market Research"` |
| 3.4 | **USER** | Writes **Content**: &lt;br&gt;`"Searched Amazon for similar products. Found 3 competitors.`&lt;br&gt;`Read this article: https://example.com/plant-tech-2024"` |
| 3.5 | **SYSTEM** | Auto-detects URL in content |
| 3.6 | **SYSTEM** | Fetches and renders **Link Preview Card** for the article |
| 3.7 | **USER** | Uploads **2 screenshots** of competitor products |
| 3.8 | **USER** | Clicks **"Post Update"** |
| 3.9 | **SYSTEM** | Adds update card to **top of timeline** |

---

## Phase 4: Continued Research (Next Day)

| Step | Actor | Action |
|------|-------|--------|
| 4.1 | **USER** | Opens the idea again |
| 4.2 | **USER** | Clicks **"Post Update"** |
| 4.3 | **USER** | Writes: `"Day 2: Cost Analysis — BOM comes to $47 per unit"` |
| 4.4 | **USER** | Posts the update |
| 4.5 | **SYSTEM** | Adds second card **above** the first on the timeline |

---

## Phase 5: Dropping the Idea (One Week Later)

| Step | Actor | Action |
|------|-------|--------|
| 5.1 | **USER** | Decides idea is too expensive |
| 5.2 | **USER** | Clicks **"Drop Idea"** |
| 5.3 | **SYSTEM** | Asks for reason |
| 5.4 | **USER** | Writes: `"Manufacturing cost too high. Margins too thin. Competitors already dominate."` |
| 5.5 | **USER** | Confirms drop |
| 5.6 | **SYSTEM** | Marks idea as **dropped** |
| 5.7 | **SYSTEM** | Displays **Drop Banner** on detail page |

---

## Phase 6: Revival (Later)

| Step | Actor | Action |
|------|-------|--------|
| 6.1 | **USER** | Reconsiders the idea |
| 6.2 | **USER** | Clicks **"Revive Idea"** |
| 6.3 | **SYSTEM** | Marks idea as **active** again |
| 6.4 | **SYSTEM** | Hides **Drop Banner** |
| 6.5 | **USER** | Posts new update: `"Day 8: Found cheaper supplier in Shenzhen"` |

---

### Outcome
- **USER** has a complete documented history of the idea's lifecycle: conception, research, setback, and potential comeback — all preserved in a structured, searchable timeline.