# 🏛 MAGNETAR ERP

## PLATFORM ARCHITECTURE V1
*(Foundation of Entire ERP)*

> **Philosophy:** An ERP should never feel like 20 different software modules glued together. It should feel like **One Operating System**. Every screen, table, drawer, search, save button, shortcut, and interaction should behave identically.

---

### 1. MAGNETAR CORE ARCHITECTURE
Everything inside the ERP should inherit from Core. Nothing should bypass Core.

```text
                        MAGNETAR CORE
                              │
 ┌────────────────────────────┼────────────────────────────┐
 │                            │                            │
Shared UI              Shared Business          Shared Infrastructure
 │                            │                            │
 ├─ Smart Drawer        ├─ Completion Engine     ├─ Event Bus
 ├─ Smart Table         ├─ Validation Engine     ├─ Logging
 ├─ Smart Form          ├─ Readiness Engine      ├─ Storage
 ├─ Search Engine       ├─ Confidence Engine     ├─ Cache
 ├─ Badge Engine        ├─ Suggestion Engine     ├─ Queue
 ├─ Timeline            ├─ Health Engine         ├─ Scheduler
 ├─ Analytics           ├─ Audit Engine          ├─ Notifications
 ├─ Permissions         ├─ Workflow Engine       ├─ Background Jobs
```

---

### 2. CORE RULE & MODULE STANDARD
Every module (Customer, Supplier, Warehouse, Employee) follows this strict stack:
`UI` → `Shared Components` → `Shared Hooks` → `Shared Engines` → `Shared Services` → `Backend` → `Database`
*No exceptions.*

**Module Interface Standard:**
Every module must implement exactly these interfaces:
`Identity` → `Capabilities` → `Completion` → `Timeline` → `Audit` → `Analytics` → `Events` → `Permissions`

---

### 3. SHARED UI ENGINES

**Shared Drawer Engine:**
Instead of `CustomerDrawer` and `ItemDrawer`, create one **Smart Drawer**. Configurable to receive Width, Header, Footer, Sections, Tabs, Actions, Validation, and Completion. Same component, different configuration.

**Shared Table Engine:**
Instead of 20 tables, create one **Smart Table**. Supports: Sorting, Filtering, Sticky Header/Footer, Resizable Columns, Saved Views, Column Chooser, Quick Filters, Bulk Actions, Virtual Scrolling, Keyboard Navigation, Pinned Columns.

**Shared Search Engine:**
One Component supporting: Search, Suggestions, Recent, History, Pinned, Favorites, Filters, Ranking, Highlighting. Used everywhere.

**Shared Form & Field Engine:**
Every form uses a **Smart Field** supporting: Validation, Suggestions, Confidence, Keyboard, Help, Audit, Permissions, Completion. *Never build fields separately.*

**Shared Badge & Progress Engines:**
- **Badges:** Support Completion, Confidence, Readiness, Health, Status, Permissions, Warnings. Same design everywhere.
- **Progress:** Item, Customer, Project... all use the same animation, colors, and behavior.

---

### 4. SHARED BUSINESS ENGINES
**Timeline, Audit, and Events:**
- Everything produces a Timeline (`Created` → `Credit Limit Changed` → `Archived`). Exactly the same as Items.
- Everything emits events (`CustomerCreated`, `InvoicePosted`).
- Nothing manually writes audit. Audit listens to the Event Bus.

**Completion, Confidence, Readiness & Health:**
These engines don't care if it's an Item or a Customer. They receive an `Entity`, `Rules`, and `Weights` and return the respective scores.

**Validation & Suggestion Engines:**
Create Validation Rules and let the engine execute them. Suggestion Engine uses the same ranking algorithm whether suggesting a Category, a City, or a Salesperson.

---

### 5. SHARED INFRASTRUCTURE ENGINES
- **Notification Engine:** Low Inventory, Payment Due, GST Pending → same engine.
- **Workflow Engine:** Generic transitions (`Quotation` → `Approval` → `Approved` → `Invoice`).
- **Import & Export Engines:**
  - Import: CSV, Excel, API, Scanner all run through: `Validation` → `Mapping` → `Suggestions` → `Preview` → `Commit`.
  - Export: PDF, Excel, CSV, Print, Email → same engine.
- **Media Engine:** Supports Image, PDF, Video, CAD, Audio (and 3D in the future).

---

### 6. SHARED PLATFORM RULES
- **Permission Engine:** Component asks `Can User Edit?` → Permission Engine returns `Yes`, `No`, `Readonly`, `Hidden`.
- **Feature Registry:** Define features (`Barcode`, `Manufacturing`) as `Enabled`, `Disabled`, or `Coming Soon`. UI changes automatically. No scattered `if (feature)`.
- **Design Tokens:** Everything (Spacing, Radius, Colors, Elevation, Animation) comes from one source. Dark Mode becomes trivial.
- **Animation Engine:** Enforce consistent durations: Hover (120ms), Dropdown (180ms), Expand (220ms), Drawer (250ms), Modal (280ms), Toast (300ms).
- **Error Engine:** Standardize errors (`Problem` → `Reason` → `Action` → `Help Link` → `Request ID` → `Retry`).
- **Empty States & Skeletons:** Use Illustrations + Explanation + Quick Actions instead of "No Data". Use the same Skeleton system everywhere.

---

### 🚀 MY BIGGEST ARCHITECTURAL SUGGESTION
**Don't Build an ERP. Build an ERP Platform.**
Every major capability should exist **once** and be reused everywhere.

#### The Three Layers of Magnetar
1. **Layer 1: Magnetar Platform** (Shared UI, Shared Engines, Shared Services, Shared Infrastructure)
2. **Layer 2: Business Modules** (Items, Customers, Suppliers, Sales, Purchase, Inventory, Finance, CRM, HR)
3. **Layer 3: Intelligence** (Suggestions, Analytics, Automation, AI Assistant, Insights, Predictions)

*This architecture is how products like Salesforce, Dynamics 365, and Odoo evolve without becoming impossible to maintain.*

---

### 🎯 NEXT STEPS: TRANSITION TO IMPLEMENTATION
Stop writing documentation and start extracting a real Platform package from the codebase.

**Target Frontend Directory Structure:**

```text
frontend-react/
├── platform/                 # LAYER 1
│   ├── components/
│   │   ├── SmartDrawer/
│   │   ├── SmartTable/
│   │   ├── SmartField/
│   │   ├── SearchableSelect/
│   │   ├── CompletionRing/
│   │   ├── StatusBadge/
│   │   └── Timeline/
│   ├── hooks/
│   ├── engines/
│   ├── services/
│   ├── theme/
│   ├── accessibility/
│   └── keyboard/
├── modules/                  # LAYER 2
│   ├── items/
│   ├── customers/
│   ├── suppliers/
│   └── inventory/
```

This is the point where documentation transitions into implementation. Instead of writing another 100 pages, the next investment should be building this reusable Platform layer. Every module created afterward will be dramatically faster to develop, easier to maintain, and naturally consistent with the vision.
