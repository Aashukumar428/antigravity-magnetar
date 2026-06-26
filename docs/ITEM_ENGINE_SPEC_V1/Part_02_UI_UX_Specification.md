# 📖 MAGNETAR ERP Item Engine Specification

## PART 2: COMPLETE UI / UX ARCHITECTURE

---

### 1. Purpose of the Item Workspace

The Item Workspace is **not** an Item List. It is the operational control center for everything related to Items and Services. The user should spend **90% of his item management time on this single screen**.

The user should rarely need to navigate elsewhere. Everything should be accessible through:

* Table
* Right Drawer
* Smart Filters
* Search
* Context Menus
* Bulk Actions

---

### 2. Design Goals

Every UI decision must satisfy these goals.

#### Goal 1: Speed

The interface should always feel responsive.
*Target:* Every interaction < 250ms.

#### Goal 2: Clarity

No unnecessary visual noise. Every visible element must answer: *"Why am I here?"*

#### Goal 3: Progressive Disclosure

Never show advanced controls before the user needs them.

#### Goal 4: Context Preservation

Opening drawers, editing items, viewing analytics, uploading media should never make the user lose context of the table.

#### Goal 5: Visual Confidence

Users should immediately understand what's complete, what's missing, what's important, and what's optional without reading documentation.

---

### 3. Overall Page Layout

The page is divided into six permanent zones. Nothing should overlap. Nothing should unexpectedly resize vertically.

```text
┌──────────────────────────────────────────────────────────────────────────┐
│ Top Navigation                                                   User    │
├──────────────────────────────────────────────────────────────────────────┤
│ KPI Cards                                      Right Sidebar (persistent)│
├──────────────────────────────────────────────────────────────────────────┤
│ Toolbar                                                         │        │
├─────────────────────────────────────────────────────────────────┤        │
│ Filter Bar                                                      │        │
├─────────────────────────────────────────────────────────────────┤        │
│                                                                 │        │
│                                                                 │ Drawer │
│                  Scrollable Table                               │        │
│                                                                 │        │
│                                                                 │        │
├─────────────────────────────────────────────────────────────────┤        │
│ Sticky Pagination                                               │        │
└──────────────────────────────────────────────────────────────────────────┘
```

---

### 4. Visual Hierarchy

The user's eyes should naturally move in this order:
`KPIs` → `Toolbar` → `Search` → `Filters` → `Table` → `Drawer`
The drawer is secondary. The table remains the primary workspace.

---

### 5. Color Philosophy

Color is never decorative. Every color communicates meaning.
* **Navy:** Primary actions, Headers, Workspace identity.
* **Blue:** Interactive controls, Buttons, Selection, Links.
* **Green:** Healthy, Complete, Success, Ready.
* **Orange:** Needs attention, Low stock, Partial completion.
* **Red:** Critical, Missing, Invalid, Out of stock.
* **Purple:** Analytics, Insights, Recommendations.
* **Gray:** Disabled, Coming soon, Unavailable.

*No random colors. Every component inherits from this semantic system.*

---

### 6. White Space Rules

Every section breathes. Never cram information.
*Minimum spacing:* Cards (16px), Sections (24px), Major Zones (32px).

---

### 7. Typography Rules

Three levels only: Heading, Section, Body. Avoid more than three font sizes visible simultaneously. Visual consistency increases perceived speed.

---

### 8. KPI Area

KPIs are not statistics. They are decision cards. Each card answers: *"Should I take action?"*

*Cards:* Total Items, Total Services, Inventory Value, Low Stock, Out Of Stock, Top Selling (30 Days), Quick Items, Ready Items.
*(Notice the last two directly support the completion workflow).*

Each KPI card contains: `Large number` → `Title` → `Small trend` → `Optional action (Clickable)`.

---

### 9. Toolbar

Toolbar is always visible.
*Contains:* Goods/Services Toggle, + New Item, Import, Export, Bulk Actions, Columns, More.
*(Goods / Services is always left-most).*

---

### 10. Goods / Services Toggle

This is **not** a filter. It changes the workspace.
Switching changes: KPIs, Table, Search scope, Drawer defaults, Filters, Context menu.
*No page reload. 250ms fade transition.*

---

### 11. Search Bar

The search bar is the heart of the page.
*Searches:* Name, SKU, Barcode, Brand, Category, HSN, Tags, Description.

* Suggestions appear after 2 characters (Max 8 suggestions, grouped by type).
* Keyboard-first: Arrow keys, Enter, Escape. Mouse optional.

---

### 12. Smart Filters

Filters are always visible.
*Primary filters:* Category, Brand, Status, Completion, Warehouse, GST, Inventory, Price List.
Every filter shows counts (e.g., `Electronics (85)`). No Apply button. Changes are live.

---

### 13. Filter Chips

Every active filter becomes a chip.
Each chip is removable, keyboard accessible, and individually clearable.

---

### 14. Table Philosophy

The table is the workspace. Not the drawer. Users spend most of their day here. Everything is optimized around table efficiency.

---

### 15. Table Columns

*Default columns:* Image, Item, SKU, Category, Brand, Price, Stock, Completion, Status, Last Updated, Actions.
*(Services automatically replace Stock with Service Type).*

---

### 16. Completion Column

One of Magnetar's signature features. Instead of text, show circular progress: `🟢 100%`, `🟡 78%`, `🟠 45%`, `🔴 18%`.
*Hover:* "Click to complete setup".
*Click:* Opens drawer. Automatically scrolls to first incomplete capability.

---

### 17. Status Column

Independent from completion.
*Possible values:* Draft, Ready, Active, Inactive, Discontinued. (Color coded).

---

### 18. Row Hover

Hovering should reveal: quick actions, preview button, favorite button, duplicate button (without moving other columns).

---

### 19. Sticky Table Header

Header never scrolls. Users always know which column they're reading.

---

### 20. Sticky Pagination

Pagination never disappears. Rows scroll. Page does not.
*Supported sizes:* 20, 50, 100, 200 (Remembers user preference).

---

### 21. Right Drawer

The drawer is not a popup. It is an extension of the workspace.
*Width:* 500px. Table smoothly shrinks. No overlay. No backdrop. Context preserved.

---

### 22. Drawer Layout

Three permanent regions: `Sticky Header` → `Scrollable Content` → `Sticky Footer`. (Only the middle scrolls).

---

### 23. Drawer Header

Always visible.
*Contains:* Item Name (or "New Item"), Status Badge, Completion Circle, Actions.

---

### 24. Drawer Footer

Always visible. Button labels adapt to reinforce progress.
*During quick creation:* Save Draft, Quick Save, Quick Save & Add Another.
*Once readiness threshold is reached:* Save Item, Save & Continue, Save & Add Another.

---

### 25. Empty States

Every empty state teaches. Not just "No Data".
*Example:* `No Items Yet. Create your first item in under 10 seconds. [New Item]`

---

### 26. Loading States

Never show blank screens. Use skeletons. Skeletons preserve layout. No jumping.

---

### 27. Disabled Features

Do **not** hide. Gray it out.
*Tooltip example:* `Coming Soon. Automatic barcode generation will be available in a future update.`
Users understand the roadmap.

---

### 28. Micro Interactions

Every animation communicates. Fast interfaces feel intelligent. Never exceed 300ms.
*Maximum durations:* Hover 150ms, Expand 220ms, Drawer 250ms, Morph 250ms, Fade 150ms.

---

### 29. Scroll Philosophy

Only these areas scroll: Table rows, Drawer content, Dropdown results. Nothing else. The overall page height remains stable. No "page jumping."

---

### 30. UI Constitution

Every future component must obey these rules:
* Never block the user from saving because optional information is missing.
* Every important status must be visible without opening the drawer.
* Every suggestion must be editable.
* Every interaction must work with keyboard.
* Every advanced capability starts collapsed.
* Every empty state teaches.
* Every disabled feature explains why.
* Every animation has purpose.
* The table is always the primary workspace.
* The drawer never steals context.
* The ERP should feel like it is assisting, never interrogating, the user.
