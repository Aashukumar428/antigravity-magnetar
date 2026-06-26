# 📖 MAGNETAR ERP Item Engine Specification

## PART 3: ITEM CREATION ENGINE

---

## SECTION 1: CREATION FLOW ARCHITECTURE

### 1. Before We Design Fields
We need to fix one mistake that almost every ERP makes. Most systems (SAP, Oracle, Odoo, ERPNext) think like this:
`FORM` → `VALIDATION` → `SAVE`

Magnetar will think differently:
`OBJECT` → `CAPABILITIES` → `BUSINESS READINESS` → `SAVE`

This changes everything.

---

### 2. The User is NOT Filling a Form
The user is actually **Building a Business Object**.
Initially, the item knows nothing. Gradually, it learns. Eventually, it becomes business-ready.

**Item Evolution:**
`Idea` → `Identity` → `Commercial` → `Inventory` → `Compliance` → `Media` → `Business Rules` → `Ready` → `Operational`

We never think `Page 1` → `Page 2`. We think in terms of **Business maturity**.

---

### 3. Therefore, No Creation Tabs
We REMOVE Overview, Pricing, Inventory, Media, etc., during creation.
These are **EDIT tabs**. Not CREATE tabs. Huge difference.

---

### 4. New Item Flow
Click `+ New Item` → Drawer Opens → **First Screen**

#### SCREEN 1: What do you want to create?

━━━━━━━━━━━━━━━━━━━━━━
📦 Goods
Physical products
↓
🏷 Inventory → Barcode → Warehouses
━━━━━━━━━━━━━━━━━━━━━━
🛠 Service
Non inventory
↓
SAC → Pricing → GST
━━━━━━━━━━━━━━━━━━━━━━

*Nothing else. No form.*

**Reason:** The user first answers "What am I making?", not "What is the HSN?".
**Interaction:**
- Selecting a card expands it with a small tick and blue border.
- The "Continue" button is enabled.
- **Keyboard:** Arrow Keys to move, Enter to select.

---

#### SCREEN 2: Identity (Not Basic Information)
This defines WHO the item is.

**Fields:**
- Item Name *
- SKU
- Category
- Brand
*Nothing else, because everything else depends on these.*

**Example:**
User writes `Dell Latitude 5440`. ERP immediately triggers background engines:
`Category Engine` → `Brand Engine` → `SKU Engine` → `Completion Engine` → `Recent Engine` → `Duplicate Engine`.

---

### 5. Item Name
The most important field. Contributes **25%** of completion.
- Cannot be blank. Leading/trailing spaces removed. Multiple spaces normalized.
- Unicode allowed. Emoji rejected. HTML rejected. JS rejected.
- Maximum 255 characters. Soft warning after 120 characters.

**Live Duplicate Detection:**
Not after save. If user types `Dell Latitude`, immediately show below:

```text
Similar Items:
98% Dell Latitude 5430
95% Dell Latitude 5440
92% Dell Latitude Battery
```

User can click: Open, Duplicate, Ignore. This prevents thousands of duplicates.

---

### 6. Category Engine
When user types `Dell Latitude`, the category dropdown automatically populates:

```text
Suggested
🟢 Laptop (98%)
🟢 Electronics (95%)
🟡 Office Equipment (74%)
──────────────
All Categories
```

Each suggestion contains Name, Confidence, and Reason. (Hover: "Matched 342 similar items").

**Color Rules:**
- `95+`: Green
- `80-94`: Blue
- `60-79`: Yellow
- `Below`: Gray
- *Never Red.* Red implies error. Suggestions aren't errors.

---

### 7. Brand Engine
Independent from Category. Uses Item Name, History, Previous Items, Popularity.
Example: `Dell Latitude` → `Dell (99%)` | `HP (14%)` | `Lenovo (8%)`
Again: Confidence, not enforcement.

---

### 8. Smart SKU Engine
Never generate SKU directly inside ItemDrawer. The drawer asks the `SKU_ENGINE` with inputs: Name, Category, Brand, Company Rules.

**Returns Top Suggestions:**

```text
LAP-DEL-00452 (99% - Auto)
──────────────
LAP-DL-00452 (96%)
──────────────
ELE-DEL-00452 (91%)
──────────────
Manual
```

**SKU Types Stored in Backend (`sku_source`):**
1. `AUTO`: System generated.
2. `SMART`: User selected suggestion.
3. `MANUAL`: Typed manually.
*(Crucial for policy changes years later).*

**SKU Info Icon:**
Shows Company Rule (e.g., `<Category>-<Brand>-<Running Number>`), reserved prefixes, forbidden characters, maximum length.

---

### 9. Inline Masters
Category, Brand, UOM, Warehouse, Price List.
**Never force navigation.** Use mini popup inside the dropdown: `+ Create New Category` → enter Name → Save. Done. Dropdown refreshes and auto-selects.

---

### 10. Identity Completion & Save Philosophy
As fields are filled (Name, Category, Brand, SKU), the Progress Bar moves beautifully with no jumps.

**We NEVER ask "Do you want to save?"** Buttons change adaptively:
- Initially: `Save Draft`
- Name completed: `Quick Save`
- Identity completed: `Quick Save & Continue`
- Commercial completed: `Save Complete Item`

The ERP adapts to the user's progress.

---
---

## SECTION 2: CAPABILITY ENGINE

### 1. Philosophy
Every Item begins as an identity. It gradually acquires capabilities (like a smartphone gaining Bluetooth, NFC). Items work exactly the same.

**Initial V1 Capabilities:** Pricing, Inventory, Tax, Media, Documents, Business Rules.
**Future:** Manufacturing, Batch, Serial, Expiry, Variants, E-Commerce, AI, Barcode, QR, BOM, Rental, Subscriptions.
*Nothing changes in UI later; we simply add new capability cards.*

---

### 2. Capability Cards (Not Plain Toggles)
Instead of a plain toggle for Inventory, we use rich capability cards that teach the user.

```text
━━━━━━━━━━━━━━━━━━━━━━━━━━
📦 Inventory
Track warehouse stock
Generate stock movements
Enable reorder alerts
                         [ Enable ]
━━━━━━━━━━━━━━━━━━━━━━━━━━
```

Clicking `Enable` animates the card to expand.
**Status Types:** `Disabled`, `Configured`, `Incomplete`, `Ready`.

---

### 3. Capability 1: Pricing
**Purpose:** Allow item to participate in commercial transactions. Without it, item can exist but cannot be sold/purchased.
**Fields (Slide down on enable):** Selling Price, Cost Price, MRP, Min Selling Price, Max Discount, Price List Assignment, Currency, Tax Inclusive, Price Effective Date.
*Only "Selling Price" becomes required.*

**Validation:**
- Selling Price: Cannot be negative. Max 4 decimals.
- Cost Price: Cannot exceed MRP. Soft warning if Cost > Selling ("Selling below cost").
- **Completion:** Adds 15%.

---

### 4. Capability 2: Tax
**Purpose:** GST, HSN compliance.
**Fields:** GST Applicable, HSN (or SAC if Service), GST Rate, CESS, Reverse Charge, Tax Preference.
**Automation:** Category suggests HSN. Item Name suggests GST.
**GST Warning:** Never "Invalid GST". Use "GST not configured. You can continue and configure before invoicing."
- **Completion:** Adds 10%.

---

### 5. Capability 3: Inventory
**Availability:** Only Goods. For Services, the card is completely absent (not just disabled/hidden).
**Fields:** Warehouse, Opening Stock, Reorder Level, Safety Stock, Min/Max Stock, Negative Stock Allowed, Stock Valuation Method.
**Toggle:** Beautiful slider (OFF → Blue → ON → Expand in 220ms).
**Opening Stock:** Can be skipped (defaults to 0).
- **Completion:** Adds 20%.

---

### 6. Capability 4: Media
**Contains:** Primary Image, Gallery, Videos, 3D, PDF, Certificates, Datasheets.
**Upload:** Drag/Drop, Browse, Paste. (Future: Camera).
**Fallback:** Emoji fallback always.
- **Completion:** Adds 5%.

---

### 7. Capability 5: Documents
**Contains:** Warranty, OEM Certificate, Invoice Copy, Installation Guide, MSDA, Agreement. (Future: OCR, AI).
- **Completion:** Adds 5%.

---

### 8. Capability 6: Business Rules
Initially collapsed. Most controls greyed out with "Coming Soon" tooltip.
**Contains:** Barcode, Serial, Batch, Expiry, Country, Dimensions, Weight, Custom Fields.

---

### 9. Interactive Readiness & Backend Architecture
**Overall Score:** Computed from individual capability scores (e.g., Pricing 80%, Inventory 20%, etc.).
**Interactive Alerts:** Instead of text "⚠ Inventory Missing", provide a clickable alert: `⚠ Inventory Complete →`. Clicking it opens the Inventory card and focuses the first incomplete field.

**Capability Registry (Backend):**
Instead of hardcoding, use a registry containing: `Capability ID`, `Display Name`, `Icon`, `Available For`, `Completion Weight`, `Enabled By Default`.
Each capability has its own service (e.g., `PricingCapabilityService`), keeping the backend modular, testable, and future-proof for V2 additions like Manufacturing.

---
---

## SECTION 3: INTELLIGENCE ENGINE (The Brain)

### 1. Philosophy
The Intelligence Engine exists for one reason:
> **Every keystroke from the user should reduce the amount of future work.**

The ERP should never wait for the user to finish typing before becoming useful. It should continuously observe, infer, rank, suggest, validate, and remember.

**The Intelligence Engine is not AI.**
It is Business Intelligence + Pattern Recognition + User Memory + Rules Engine. This makes it:
- Fast and Offline-friendly
- Explainable and Predictable
- Cheap to run and Easy to audit

*(AI can be added later, but the system should already feel smart without it).*

---

### 2. Intelligence Pipeline
Every character typed by the user passes through the same pipeline independently:
`User Types` → `Normalizer` → `Duplicate Engine` → `Category Engine` → `Brand Engine` → `SKU Engine` → `Completion Engine` → `Validation Engine` → `Suggestion Ranking` → `UI Updates`

*No engine should directly depend on another.*

---

### 3. Input Normalization Engine
Before any suggestion is generated, the system automatically:
- Trims spaces and collapses multiple spaces
- Ignores case and punctuation
- Normalizes Unicode
- Ignores common stop words

**Example:** User types `Dell   Latitude--5440`. Normalized internally as `dell latitude 5440`. Every engine receives the normalized value.

---

### 4. Duplicate Detection Engine
Runs immediately after normalization to prevent duplicate catalog entries. It checks exact names and detects similarity.

**Example:** Existing item is `Dell Latitude 5440`. User types `Dell Latitude 5440 Laptop`.
- **Result:** Similarity 97%
- **Suggestion:** `Possible duplicate found: [View Existing] | [Duplicate Existing] | [Ignore]`
*Never block creation. Only assist.*

---

### 5. Category Suggestion Engine (Scoring Engine)
This is NOT AI. It is a scoring engine based on: Item Name, Previous Items, Existing Categories, Recently Used Categories, Category Frequency, and User History.

**Ranked Suggestions Example:**
- 🟢 Laptop (98%)
- 🟢 Electronics (95%)
- 🟡 Computer Accessories (76%)

Each suggestion contains: Category Name, Confidence %, Reason, Last Used, and Number of Similar Items. *(Hover: "Matched 245 previous items").*

---

### 6. Confidence Score Rules
Do not invent confidence. It comes from weighted scoring.
**Example Formula:** Item Name Match (40%) + Category History (20%) + Company History (20%) + User History (10%) + Recently Used (10%) = 100%.

**Color Code:**
- `95-100`: Green
- `80-94`: Blue
- `60-79`: Yellow
- `Below 60`: Gray
*Never red. Suggestions are not errors.*

---

### 7. Brand Suggestion Engine
Independent of category. Uses Name, Previous Brands, User History, and Existing Items.
**Example:** User types `HP LaserJet M1136`.
- **Suggestions:** HP (99%), Canon (18%), Brother (8%).

---

### 8. Dynamic Dropdown UX
Every searchable dropdown behaves the same to reduce learning time:
`Search` → `Suggested Matches` → `Recently Used` → `All Records` → `+ Create New`
Applies to Category, Brand, UOM, Warehouse, Price List, Tax Group.

---

### 9. Field Confidence UI
One of Magnetar's signature ideas. After selecting a suggestion, the field background reflects confidence:
- **95%+:** Light Green
- **80-94%:** Light Blue
- **60-79%:** Light Yellow
- **Below 60%:** Neutral Gray
*The field is never alarming. It's informative.*

---

### 10. Smart SKU Engine Architecture
Never generate SKU inside the component. Create a dedicated `SkuSuggestionService`.
**Inputs:** Item Name, Category, Brand, Company SKU Rules.

**Outputs (Ranked Suggestions):**
- LAP-DEL-00451 (99% - Category: Laptop, Brand: Dell, Sequence: 451)
- ELE-DEL-00451 (95%)
- LAP-DELL-00451 (91%)

---

### 11. SKU Sources & Rule Viewer
Every SKU stores its origin (`sku_source`) in the database: `AUTO`, `SMART`, or `MANUAL`. Never lose this information. Future SKU migration depends on it.

**Rule Viewer:** An information icon beside SKU shows Company Format, Reserved Prefixes, Examples, Current Running Number, Forbidden Characters, and Maximum Length.
**Example Rule:** `<Category>-<Brand>-<Running Number>` (e.g., LAP-DEL-00451).

---

### 12. Recently Used Engine
Every selection updates memory. Stores Category, Brand, Warehouse, UOM, GST, Price List, Supplier. Next time, `Recently Used` appears first.

---

### 13. Completion Engine & Readiness Engine
Not all fields are equal. The backend calculates and frontend displays a weighted score.
**Example Weights:** Name (25), Category (10), Brand (5), SKU (10), Price (15), Inventory (15), GST (10), Media (5), Description (5), Documents (5) = Total 100.

**Readiness ≠ Completion:** An item might have 95% completion but if Pricing is disabled, it is Not Ready. Readiness depends on enabled capabilities.

---

### 14. Validation Philosophy & Error Recovery
Never validate aggressively. Three levels:
- **Information (Gray):** e.g., Description missing.
- **Warning (Yellow):** e.g., GST missing.
- **Critical (Red):** e.g., Duplicate SKU. *(Only critical issues block activation).*

**Error Recovery:** Every error explains What happened, Why it happened, and How to fix it. Never show raw backend errors.
*Use:* `SKU already exists. Choose one of the suggested SKUs or create a new format.` instead of `Validation failed`.

---

### 15. Learning Engine & Keyboard Intelligence
The ERP learns continuously. Every confirmed selection increases confidence. (e.g., User always maps `Dell Latitude` → `Laptop`. Confidence rises over time).

**Keyboard Intelligence:** When Enter is pressed, move to the next **meaningful action**, not just the next DOM element.
*Example:* Category selected → Automatically jump to Brand. The flow should feel intentional.

---

### 16. Future AI Integration & Relationship Engine
Every suggestion service exposes the same interface (e.g., `suggestCategory()`). Today they use rules; tomorrow you can replace the internals with AI without changing the UI or APIs.

**The Relationship Engine:** Learns combinations. If Category is `Laptop`, historically Brand is `Dell/HP/Lenovo`, UOM is `Nos`, and GST is `18%`. After Category is selected, the remaining fields quietly reorder their suggestions based on historical relationships, reducing data entry dramatically.

---

### 17. Architectural Rule
Every engine must be:
- Independent & Testable
- Replaceable & Explainable
- Stateless where possible
- Observable (log why it made a suggestion)

This ensures you can improve one engine without breaking the others.

---
---

## SECTION 4: FIELD IMPLEMENTATION FRAMEWORK

### 1. Philosophy
Every field inside Magnetar follows the same engineering contract. No exceptions. When we later create `Customer Name`, `Supplier Name`, `Warehouse Name`, or `Employee Name`, they all inherit the same behavior, keeping the entire ERP strictly consistent.

---

### 2. The 15 Field Layers
Every field must be designed using these layers:

1. **Purpose:** Why does this field exist? If unclear, the field shouldn't exist.
2. **Visibility:** Possible states (`Visible`, `Hidden`, `Collapsed`, `Disabled`, `Read Only`, `Coming Soon`). Depends on Item Type, Capabilities, Permissions, Workflow, and Settings. *Never hardcode visibility.*
3. **Component Type:** Every field belongs to one UI component (e.g., `Text`, `Number`, `Money`, `Search Dropdown`, `Toggle`, `Date`, `Upload`, `Tag Input`). *Never invent custom behavior. Reuse components.*
4. **Input Rules:** Defines Minimum/Maximum Length, Allowed/Forbidden Characters, Unicode Support, Whitespace Rules, Case Rules, Auto Trim. (e.g., Emoji not allowed, HTML escaped).
5. **States:** `Idle`, `Focused`, `Typing`, `Searching`, `Loading`, `Suggested`, `Valid`, `Warning`, `Error`, `Disabled`, `Read Only`.
6. **Visual Rules:** Defines Border, Shadow, Icon, Padding, Height, Radius, Colors, Focus Ring, Placeholder, Animations, Tooltip, Help Text. *Never inconsistent.*
7. **Automation Rules:** This makes Magnetar intelligent. Every field can Auto Fill, Suggest, Calculate, Remember, Infer, Rank, Validate, or Trigger Engines (e.g., typing `Dell Latitude` triggers 6 engines without waiting).
8. **Validation Rules:** Three levels only: `Information` (Gray), `Warning` (Yellow), `Critical` (Red). *Only Critical blocks activation. Nothing blocks Quick Save.*
9. **Completion Rules:** Every field contributes to Completion, Readiness, Confidence, Automation, and Audit.
10. **Dependencies:** Every field knows "What depends on me?" (e.g., Category → HSN → GST → SKU). Changing Category marks dependents for review instead of silently overwriting.
11. **Keyboard Rules:** Every field defines behavior for Tab, Enter, Arrow Keys, Escape, etc.
12. **Backend Rules:** Documents Database Column, Nullable, Unique, Indexed, History, Audit, Permissions, Default Value, Migration, Compatibility.
13. **Error Recovery:** Every error explains What happened, Why, and How to fix. *Never raw messages or stack traces.*
14. **Learning Rules:** Every field can teach the ERP (e.g., Category selected → frequency increases).
15. **Future Expansion:** Documents Future AI, Barcode, OCR, Manufacturing, APIs. *Nothing should become a dead end.*

---

### 3. Field Priority
Not all fields are equal.
- **Tier 1 (Identity):** Item Name, Category, Brand, SKU. Define the object. Highest priority.
- **Tier 2 (Commercial):** Price, GST, HSN, UOM. Defines business usage.
- **Tier 3 (Operational):** Inventory, Warehouse, Reorder, Stock, Media, Documents. Used after item exists.
- **Tier 4 (Enhancement):** Description, Tags, Notes, Weight, Dimensions, Custom Fields. Improve quality. Never block readiness.

---

### 4. Field Design Rules
These 10 rules apply to every field:
1. Never force typing if searching is possible.
2. Never force searching if suggesting is possible.
3. Never force selection if inference is possible.
4. Never lose typed data.
5. Every field should recover gracefully after refresh or temporary connection issues. Draft state should remain recoverable.
6. Changing one field should never silently destroy another field. (Show: `Changing Category may affect GST, SKU. Continue?`).
7. Every important field should explain itself. (e.g., clicking ⓘ next to SKU shows Company SKU Rules).
8. Every field should have a logical completion order for keyboard navigation (Name → Category → Brand → SKU). Not just visual order.
9. Every field supports Undo during the current editing session where feasible. *Never punish experimentation.*
10. Every field supports Audit (Who changed? When? Old value? New value? Reason?).

---

### 5. FIELD ORCHESTRATOR
Instead of every field talking to every engine independently, they all communicate through one coordinator.

**Flow:**
`FieldChanged` → `Field Orchestrator` → `Determines which engines to run` → `Runs them` → `Combines results` → `Returns one update package`

**Benefits:**
- No duplicated logic.
- Easier debugging and testing.
- Easier future AI integration.
- Cleaner React components.
- Backend and frontend stay in perfect sync.

This orchestration layer will become one of the most important pieces of Magnetar's architecture.

---
---

## SECTION 5: IDENTITY FIELD ENGINE

### 1. Philosophy
The Identity Layer is the **DNA** of an Item. If the identity is wrong, everything becomes wrong.
Every module (Quotation → Sales Order → Purchase → Inventory → Analytics → GST → Manufacturing → Reports) depends on these four Tier-1 fields: `Item Name`, `Category`, `Brand`, and `SKU`.

---

### FIELD 1: ITEM NAME ENGINE

**Purpose:** This is NOT simply a label. This is the business identity. Every intelligent feature starts from here. `Item Name` is the root node.

**UI Component:** Modern Floating Label Input.
- Left Icon: `📦 Goods` or `🛠 Service` (according to selected type).
- Right Icons: `ⓘ`, `Duplicate Indicator`, `Clear Button` (Never more than three icons).

**Placeholder:** Dynamic examples to teach users.
- Goods: `Example: Dell Latitude 5440`
- Sports: `Example: Nivia Football Size 5`
- Services: `Example: Laptop Installation`

**Typing Behavior:** The ERP starts observing immediately after the first character.
- **2 Characters:** Duplicate Engine starts.
- **3 Characters:** Category Engine, Brand Engine, and Recently Used Engine start.
- **5 Characters:** SKU Engine and Relationship Engine start.
*Nothing waits until blur.*

**Live Duplicate Detection:** Inline (not a popup). User never loses focus.
If user types `Dell Latitude 5440 Laptop`, immediately show possible matches below the input:
- 98% Dell Latitude 5440 (`Open` | `Duplicate` | `Ignore`)

**Completion:** Weight is **25%** (Highest in the entire engine). Until Name exists, Maximum Completion cannot exceed 25%.

**Validation & Auto Fix:**
- Minimum 2 characters. Maximum 255 characters.
- Allowed: Unicode, Hindi, English, Numbers, Brackets, Slash, Dash.
- Forbidden: HTML, Scripts, Invisible Characters, Emoji.
- Auto Fix: Consecutive spaces, leading, and trailing spaces are automatically collapsed (e.g., `Dell     Latitude` → `Dell Latitude`).

**Error Messages:**
- *Guide, never scare.*
- Instead of `Invalid Name`, use `Item name must contain at least 2 visible characters.`
- Instead of `Duplicate`, use `A very similar item already exists. Review before creating another.`

**Backend & Audit:**
- Database: `item_name VARCHAR(255)`. Full Text Indexed, Search Optimized.
- Audit: Every rename stored with Old Value, New Value, Who, When, Why.

---

### FIELD 2: CATEGORY ENGINE

**Purpose:** Category is NOT grouping. Category determines behavior (GST, Inventory, Reports, Purchase Rules, Analytics, Suggestions).

**Component:** Searchable Smart Dropdown (Never HTML Select).

**Dropdown Layout:** Exactly the same everywhere.
- `Search...`
- **Suggested:** `Laptop (98%)`, `Electronics (95%)`
- **Recently Used:** `Electronics`, `Sports`
- **All Categories**
- `+ Add Category`

**Matching Engine & Colors:** Uses Item Name, Previous Items, Company Data, User History, Relationships.
- `95-100%`: 🟢 Green (Field background: Light Green)
- `80-94%`: 🔵 Blue (Field background: Light Blue)
- `60-79%`: 🟡 Yellow (Field background: Light Yellow)
- `Below 60%`: ⚪ Gray (Field background: Neutral Gray)

**Inline Add:** Bottom `+ Add Category` opens a Mini Drawer (Not Modal) with `Name`, `Parent`, `Description`. On Save, automatically selects it.

**Changing Category:** Very important. Changing category from `Laptop` to `Furniture` shows a popup:
> "Changing category may affect GST, HSN, SKU, Business Rules. Proceed? [Cancel] [Continue]"

**Backend & Completion:** `category_id` (Indexed FK). Contributes **10%** to completion.

---

### FIELD 3: BRAND ENGINE

**Purpose:** Brand is independent. Never derive Brand exclusively from Category.

**Component:** Searchable Dropdown. Suggestions use Item Name, History, Relationships, Popularity, Previous Selections.
- Example for `Dell Latitude`: `Dell (99%)` | `HP (18%)` | `Lenovo (10%)`

**UI & Behavior:** Field colors and inline add `+ Add Brand` work exactly like Category to maintain consistency.

**Backend & Completion:** `brand_id` (Indexed FK). Contributes **5%** to completion.

---

### FIELD 4: SKU ENGINE
*This is one of the biggest engines. SKU is the Business Identifier.*

**Component:** Search + Suggestion Hybrid. Layout includes SKU text and an `ⓘ` icon. Clicking the field opens a dropdown:
- `Search SKU...`
- **Suggested:** `LAP-DEL-00451 (99% - Auto)` | `LAP-DE-00451 (96%)`
- **Manual Entry**

**Company SKU Rules:** Clicking `ⓘ` shows the policy so the employee never has to ask a manager.
- Example: `<Category>-<Brand>-<Sequence>` (e.g., `LAP-DEL-00451`).

**SKU Sources & Auto Increment:**
- Stored as `AUTO`, `SMART`, or `MANUAL`.
- Auto Increment: Backend owns sequence generation. Engine automatically suggests `LAP-DEL-00452` to prevent duplicate queries from frontend.

**Manual Entry:** Allowed but immediately checked. If duplicate, suggests alternatives. *Never block Quick Save.* Only `Ready State` blocks duplicate SKU.

**Smart Repair (Future Module):** Admin mass update workspace for Manual, Missing, Duplicate, or Old Format SKUs.

**Completion:** Contributes **10%**.

---

### Tier 1 Identity Completion
Completing the identity fields alone contributes half of the item's completion.
`Name (25%)` + `Category (10%)` + `Brand (5%)` + `SKU (10%)` = **50% Total**.
This perfectly aligns with the Quick Item philosophy.

---

### NEW ENGINE: Identity Confidence Engine
Different from Completion.
- **Completion:** Tells us *how much data exists*.
- **Confidence:** Tells us *how trustworthy the identity is*.

**Example:**
- Name: 100% | Category: 98% | Brand: 100% | SKU: 96% → Overall Identity Confidence: 98%.
- If a user manually forces mismatched fields, Completion might be 100%, but Identity Confidence could drop to 52%.
- Analytics could later show: *"You have 37 items with low identity confidence. Review them."*

---
---

## SECTION 6: ITEM STATE ENGINE (Quick Save, Draft, Completion & Lifecycle)

### 1. Philosophy
Current ERPs think: `Form` → `Save` → `Done`
Magnetar thinks: `Idea` → `Business Object` → `Business Asset` → `Business Intelligence`

Saving is **not an event**. Saving is **a continuous journey**.

**Rule 1: There is ONLY ONE Item.**
Never create `Draft Item`, `Quick Item`, or `Complete Item` as different database records. The database contains only one `items` table. Everything else is metadata.

---

### 2. Backend State (`item_state`)
Every Item stores an `item_state` to define its lifecycle stage:
- **DRAFT:** Created. Minimum information. Can participate nowhere.
- **IDENTIFIED:** Identity complete (Name, Category, Brand, SKU). Search works. Cannot sell or purchase.
- **CONFIGURING:** Capabilities are being added (Inventory, Pricing, Media, GST, Business Rules).
- **READY:** Business ready. Everything required completed. Waiting for activation.
- **ACTIVE:** Can be used everywhere in transactions.
- **INACTIVE:** Temporarily hidden. Historical data remains.
- **DISCONTINUED:** Cannot create new transactions. History preserved.
- **ARCHIVED:** Read-only forever.

*Note: Your UI can still show "Quick Item", but the backend strictly stores "IDENTIFIED". This is highly scalable.*

---

### 3. Creation Flow
`Click New Item` → `Goods/Services` → `Identity` → `Save` → `Backend creates Item (IDENTIFIED)` → `Drawer Morphs into Capability Workspace` → `User completes fields` → `READY` → `Activate` → `ACTIVE`
*Notice: No Draft Page. No Wizard. No New Record. Same object throughout the journey.*

---

### 4. Save Philosophy & Button Logic
We use four adaptive buttons based on the user's stage:

1. **Save Draft:** "I am not even sure." Keeps incomplete values. Hidden from searches and transactions.
2. **Quick Save:** "Identity complete." Creates the real Item (State: `IDENTIFIED`). Search, duplicates, history, and audit activate.
3. **Save & Continue:** Stays inside the drawer and morphs into the capability setup.
4. **Complete & Activate:** Only visible when Readiness == 100%. Creates `ACTIVE` state. Immediately usable.

**Button Logic Example:**
- When drawer opens: `[ Save Draft ]` `[ Quick Save (Disabled) ]`
- Name entered: `[ Save Draft ]` `[ Quick Save ]`
- Identity complete: `[ Quick Save ]` `[ Quick Save & Continue ]`
- Capabilities completed: `[ Save ]` `[ Activate ]`
- Already Active: `[ Save Changes ]`

---

### 5. Draft Philosophy & Auto Save Engine
Every Item always has a **Draft Snapshot**. (Think Git). If a user edits inventory and the browser crashes, reopening the ERP shows: *"Recovered unsaved changes. [Restore?] [Discard?]"*

**Auto Save Engine:** Never auto-save directly into the production Item.
`Typing` → `3 Seconds Idle` → `Draft Snapshot` → `Local Cache` → `Server Draft`
*Only clicking Save formally updates the Item.*

**Draft Storage Priority:** 1. Browser → 2. Session → 3. Server (Fast, reliable, offline-ready).

---

### 6. Progress Checkpoints & Animations
Progress is shown as a timeline with names and percentages above/below each node:
`Identity (100%)` ━━━━ `Business (65%)` ━━━━ `Inventory (0%)` ━━━━ `Media (0%)` ━━━━ `Ready (46%)`

**Progress Animation:** Never jump. The line grows linearly (220ms). Exactly like premium onboarding flows (Stripe, Linear.app).

**Drawer Morph:** When moving to capabilities, the Identity section collapses and slides upward. Capability cards fade upward. Readiness panel expands. It feels alive.

---

### 7. UX Protections & Collaboration
- **Unsaved Changes:** Never use the ugly browser popup. Use a custom modal: `[Save Draft]` `[Discard]` `[Continue Editing]`. (Pressing `ESC` opens this modal).
- **Multi-Tab Protection:** If an item is opened in two tabs, show a warning: `Already being edited. [Continue Read Only] [Take Control]`.
- **Record Lock (Soft Lock):** Never hard lock. Another user can still open the item but sees an indicator: `Raj Kumar is editing (2 minutes ago)`.

---

### 8. Technical Architecture & API Flow
- **Quick Save:** Uses `POST /items`. Returns `item_id`, `state`, `completion`, `readiness`.
- **Everything Else:** Uses `PATCH /items/{id}`. No multiple create endpoints.
- **Optimistic UI:** Never wait. When the user presses Quick Save, immediately show `✓ Creating...` and start the drawer morph. If the backend fails, return the UI, keep data, and show retry.
- **Retry Queue:** If the internet drops, queue the update (`Pending Sync 1, 2, 3`). ERP continues seamlessly. Syncs when online.

---

### 9. Activity Timeline
Every Save creates an event from second zero:
`Created` → `Category Changed` → `Brand Updated` → `GST Enabled` → `Inventory Enabled` → `Image Uploaded`

---

### 10. NEW ENGINE: Item Health Engine
Health asks: *"Is this Item healthy enough to remain in the ERP?"*
- No sales for 2 years → Health: Warning
- Missing Image → Low Health
- Duplicate SKU later discovered → Critical
*Health becomes the foundation for future analytics.*

---

### 11. Final Architecture: The Four Scores
Every Item now owns four independent scores:
1. **Completion:** *How much data exists?* (e.g., 100%)
2. **Readiness:** *Can the business use it?* (e.g., 85%)
3. **Confidence:** *How correct is the identity?* (e.g., 94%)
4. **Health:** *Should someone review this item?* (e.g., 72%)

These four scores are Magnetar's biggest differentiator, continuously answering questions far beyond "saved" or "not saved."

---

## 🚨 END OF CONCEPTUAL ARCHITECTURE

We have established an incredibly robust foundation:
- Identity Engine
- Capability Engine
- Intelligence Engine
- Completion Engine
- Readiness Engine
- Confidence Engine
- Health Engine
- Field Orchestrator
- Relationship Engine
- Learning Engine

**The next phase will focus entirely on translating these engines into Concrete Implementation Artifacts:**
- React components, Hooks, Context/State structure
- Backend services, Database tables
- Event bus & API contracts
- Background jobs & Caching strategies
