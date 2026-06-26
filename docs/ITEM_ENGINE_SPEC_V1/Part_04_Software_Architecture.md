# 🏛 MAGNETAR ERP Item Engine Specification

## PART 4: SOFTWARE ARCHITECTURE (Frontend + Backend + Database + Events)

---

### 1. Philosophy
The biggest mistake ERP developers make is placing everything inside a massive 5000-line React component (e.g., `ItemDrawer.jsx`). This becomes impossible to maintain.

Magnetar strictly follows:
`Small Components` → `Small Engines` → `Small Services` → `One Orchestrator`
*Every layer has exactly one responsibility.*

---

### 2. Overall Architecture
Nobody skips layers. Data strictly flows as follows:
1. USER
2. React UI
3. Field Components
4. Item Form Context
5. Field Orchestrator
6. Capability Engine
7. Business Services
8. REST API
9. Application Layer
10. Domain Layer
11. Repositories
12. PostgreSQL

---

### 3. FRONTEND ARCHITECTURE
The current `ItemDrawer.jsx` will be modularized into:

components/
  ItemDrawer/
    ItemDrawer.jsx
    ItemHeader.jsx
    ItemProgressBar.jsx
    ItemFooter.jsx
    IdentitySection.jsx
    CapabilitySection.jsx
    CapabilityCard.jsx
    CapabilityGrid.jsx
    ReadinessPanel.jsx
    CompletionCircle.jsx
    ItemTimeline.jsx
    UnsavedChangesModal.jsx
    DuplicatePanel.jsx
    SuggestionDropdown.jsx
    SearchableField.jsx
    SmartToggle.jsx
    InlineCreateModal.jsx
    ConfidenceBadge.jsx
    ItemStatusBadge.jsx

*Every component should remain below **300 lines** whenever practical. Larger logic belongs in hooks or services.*

---

### 4. Custom Hooks
Never place business logic inside JSX. React components become mostly UI.
- `useItemCreation()`
- `useCompletion()`
- `useReadiness()`
- `useSkuSuggestions()`
- `useCategorySuggestions()`
- `useBrandSuggestions()`
- `useDuplicateDetection()`
- `useDraftRecovery()`
- `useKeyboardNavigation()`
- `useFieldValidation()`
- `useCapabilityEngine()`
- `useItemTimeline()`
- `useUnsavedChanges()`
- `useAutoSave()`

---

### 5. Services
Never call APIs directly from components. Services return normalized objects so components never know the raw API shape.
- `ItemService`, `SkuService`, `CategoryService`, `BrandService`, `MediaService`, `DocumentService`, `InventoryService`, `ValidationService`, `SearchService`

---

### 6. Context API
Instead of 50 `useState()` calls, use a single `ItemContext` containing:
- Current Item
- Completion & Readiness
- Capabilities
- Drawer State
- Validation, Suggestions, Unsaved Changes, Timeline
*One provider. One source of truth.*

---

### 7. FIELD ORCHESTRATOR
This becomes the brain. Instead of a field independently calling 7 hooks, the flow is:
`Item Name Changed` → `Field Orchestrator` → `Decides to Run: Category, Brand, SKU, Validation, Completion` → `Merges Results` → `Updates Context`.
*React stays completely clean.*

---

### 8. STATE MACHINE
No random `if (open) ... if (created) ... if (edit)` UI states.
Transitions only: `CREATE` → `IDENTITY` → `CONFIGURE` → `READY` → `ACTIVE`

---

### 9. BACKEND ARCHITECTURE (DDD Lite)
Not full DDD, not strict MVC. A hybrid structure:
`Controllers` → `Application Services` → `Domain Services` → `Repositories` → `Database`

**Controllers:** Never contain business logic. Only: Receive → Validate → Call Service → Return.

---

### 10. Domain Services & Engines
Example: `ItemService` coordinates independent engines (`Completion`, `Capability`, `Readiness`, `Audit`, `Timeline`, `Validation`). Controllers never know about these internal engines.

**Independent Engines:**
- **Completion Engine:** `calculateCompletion()` → Returns `72%`. Never writes to the database.
- **Readiness Engine:** `calculateReadiness()` → Returns `READY` | `NOT READY` | `BLOCKED`.
- **Confidence Engine:** `calculateConfidence()` (Only applied to Identity fields).
- **Health Engine:** Runs as a Background Job. Not on every save.
- **Suggestion Engine:** Unified interface (`suggest()`) used by Category, Brand, SKU, Warehouse, GST, etc. Returns confidence, reason, and ranking. No duplicated code.
- **Validation Engine:** Uses a Validation Pipeline (`collect rules` → `execute` → `merge results`) instead of hardcoded methods. Much easier to extend.

---

### 11. EVENT BUS
Every action becomes an event, allowing Analytics, Notifications, Audit, and Automation without changing Item code.

**Event Flow Example (Image Upload):**
`ImageUploaded` → `Event Bus` → Triggers Listeners: `[Timeline, Completion, Audit, Analytics]`
*Beautiful architecture compared to updating everything inside a single upload function.*

---

### 12. DATABASE DESIGN
Keep the core `items` table lean. Never add 300 columns to one table. Use modular tables:
- `items`, `item_media`, `item_prices`, `item_capabilities`, `item_completion`, `item_history`, `item_events`, `item_drafts`

---

### 13. CACHING & BACKGROUND JOBS
**Cache:** Suggestions should cache for 5 minutes. If `Dell` is already searched, don't query DB again. Invalidate when masters change.

**Background Jobs:** UI stays fast because not everything happens synchronously.
- Generate Thumbnails, OCR, Barcode Generation, Confidence Recalculation, Analytics, Search Indexing.

---

### 14. SEARCH INDEX
Don't search the `items` table directly. Maintain a Search Index (e.g., PostgreSQL full text, eventually Elastic/OpenSearch). Future ready.

---

### 15. AUDIT & TIMELINE
- **Audit:** Must never live inside services. Every event creates an audit automatically.
- **Timeline:** Reads from `Events`, not from `Items`. Very important distinction.

---

### 16. LOGGING & ERROR HANDLING
- **Logging:** Never `console.log()`. Use structured logging. Every request gets: `request_id`, `user_id`, `company_id`, `item_id`. Debugging becomes easy.
- **Error Handling:** Never throw database errors to the UI. Every service returns: `Success`, `Warnings`, `Errors`, `Actions`.
  - Example: `SKU Exists` → Provides `Suggested Alternatives` & `Recommended Action`. UI renders intelligent guidance instead of generic failures.

---

### 17. TESTING
Every Engine must have its own tests (pure functions). Completion, SKU, and Confidence don't need React to be tested.

---

### 18. THE BIGGEST SUGGESTION: Shared ERP Engine Layer
Instead of building an `Item Completion Engine` and a `Customer Completion Engine` separately, build a **Shared Completion Engine**.

**The Shared Stack:**
- Completion Engine
- Suggestion Engine
- Validation Engine
- Readiness Engine
- Confidence Engine
- Draft Engine
- Timeline Engine
- Event Bus
- Audit Engine
- Keyboard Navigation Rules

The Item module becomes the **reference implementation**, and every future module (Customers, Suppliers, Employees) inherits the exact same architecture. This provides a perfectly consistent UX and drastically reduces duplicated code.

---

### 🏛 Final Architecture Vision

At the highest level, Magnetar ERP looks like this:

```text
                  ERP Core Platform
                         │
 ┌───────────────────────┼────────────────────────┐
 │                       │                        │
Shared Engines      Shared UI System      Shared Services
 │                       │                        │
 ├─ Completion      ├─ Drawer            ├─ Search
 ├─ Readiness       ├─ Smart Table       ├─ Media
 ├─ Confidence      ├─ Smart Form        ├─ Storage
 ├─ Validation      ├─ Search Dropdown   ├─ Notifications
 ├─ Timeline        ├─ Progress UI       ├─ Audit
 ├─ Event Bus       ├─ Badges            ├─ Permissions
 └─ Suggestions     └─ Modals            └─ Logging
                         │
        ┌────────────────┼────────────────┐
        │                │                │
     Items          Customers        Suppliers
        │                │                │
     Sales          Purchases       Inventory
        │                │                │
             Analytics • CRM • Finance
```
