# 🏛 MAGNETAR ERP Item Engine Specification

## PART 7: API CONTRACTS, STATE MACHINE & IMPLEMENTATION BLUEPRINT

> **Purpose:** This document defines how every part of the application communicates. After this section, frontend and backend developers should be able to work independently while following the exact same contract.

---

### 1. API DESIGN PHILOSOPHY
Every API should answer only one business question.
- **Bad:** `POST /saveItem`
- **Good:**
  - `POST /items`
  - `PATCH /items/{id}`
  - `GET /items/{id}`
  - `POST /items/{id}/media`
  - `PATCH /items/{id}/capabilities/pricing`

---

### 2. ITEM CREATION FLOW
There is **only one POST**. Everything afterwards is a PATCH. Never create the same item twice.
`New Item` → `Goods` → `Identity` → `POST /items` → `Item Created` → `PATCH calls` → `Complete` → `PATCH /state`

---

### 3. COMPLETE STATE MACHINE
This is mandatory. Never use scattered UI states like `if (created)`, `if (edit)`, or `if (drawerOpen)`. Use one unified state machine. No other states exist.

`IDLE` → `DRAWER_OPEN` → `TYPE_SELECTION` → `IDENTITY_ENTRY` → `CREATING` → `IDENTIFIED` → `CAPABILITY_SETUP` → `READY` → `ACTIVE` → `EDITING` → `SAVING` → `SUCCESS` → `IDLE`

---

### 4. STATE TRANSITIONS
Every transition follows a strict pattern: `Current State` → `Trigger` → `Backend` → `Next State`
**Example:**
- **Current State:** `IDENTITY_ENTRY`
- **Trigger:** Quick Save
- **Backend:** `POST /items`
- **Next State (Success):** `IDENTIFIED`
- **Next State (Failure):** `IDENTITY_ENTRY`
*(Nothing else).*

---

### 5. FRONTEND STATE & REDUCER
**Context:** One Context (`ItemContext`) contains:
`drawerState`, `itemState`, `completion`, `readiness`, `confidence`, `health`, `activeCapability`, `validation`, `suggestions`, `draft`, `locks`, `loading`, `saving`.
*(Nothing should live inside random components).*

**Reducer Actions:** Instead of 50 setters, use actions. Every UI event dispatches an action.
- `OPEN_DRAWER`, `CLOSE_DRAWER`, `UPDATE_FIELD`, `ENABLE_CAPABILITY`
- `SAVE_ITEM`, `SAVE_SUCCESS`, `SAVE_FAILED`
- `LOAD_SUGGESTIONS`, `RESTORE_DRAFT`, `ACTIVATE_ITEM`

---

### 6. ACTION FLOW
Only one flow:
`User types Dell` → `Dispatch FIELD_CHANGED` → `Reducer` → `Field Orchestrator` → `Suggestion Engines` → `Validation` → `Completion` → `Render`

---

### 7. API RESPONSE & ERROR CONTRACTS
**Response Contract:** Never invent new response formats. Always:

```json
{
  "success": true,
  "data": {},
  "warnings": [],
  "validation": [],
  "suggestions": [],
  "meta": {
    "completion": 46,
    "readiness": 18,
    "confidence": 92,
    "health": 100
  }
}
```

**Error Contract:** Always structured. Severity can be `INFO`, `WARNING`, or `CRITICAL`.

```json
{
  "success": false,
  "error": {
    "code": "CATEGORY_REQUIRED",
    "message": "...",
    "action": "...",
    "severity": "warning"
  }
}
```

---

### 8. VALIDATION CONTRACT
Validation exists in three places. Never rely on only one layer.
1. **Frontend** → Instant UX
2. **Backend** → Business Rules
3. **Database** → Final Safety

---

### 9. COMPONENT & HOOK RESPONSIBILITY
- **Hooks:** Every hook owns one job. `useCompletion()`, `useReadiness()` (Good) vs `useEverything()` (Bad).
- **Components:** Every component has one responsibility. E.g., `ItemHeader` only handles the header. It does not handle Save, Validation, or API calls.

---

### 10. CONTRACTS: EVENTS, AUTOSAVE, QUICKSAVE & ACTIVATE
- **Event Contract:** Every important action becomes an event (`ITEM_CREATED` → `Timeline` → `Audit` → `Analytics` → `Notification`). Nobody calls Timeline directly.
- **Auto Save Contract:** `User types` → `3 seconds` → `Draft Snapshot`. No completion change, no audit, no timeline. Only draft is updated.
- **Quick Save Contract:** Quick Save must create Atomically: `Item`, `Completion`, `Timeline`, `Audit`, `Event`.
- **Activate Contract:** Activation validates Identity, Required Capabilities, Permissions, Duplicate SKUs, and Company Policies before changing state to `ACTIVE`.
- **Import Contract:** Imports behave exactly like manual entry. Every imported item runs suggestions, validates, creates timelines, updates completion, and creates audits. No bypasses.

---

### 11. PERFORMANCE & LOGGING
- **Performance:** Maximum frontend renders: `Typing one character` → `One reducer action` → `One orchestrator cycle` → `One render`. Avoid cascading renders.
- **Logging:** Every request gets `request_id`, `company_id`, `user_id`, `item_id`, `timestamp`. Every warning/error references the request ID.

---

### 12. TESTING & VERSIONING
- **Testing:** Every feature must include Unit tests, Integration tests, UI tests, Keyboard tests, Permission tests, Accessibility checks, and Performance regression checks.
- **Versioning:** Plan for versioning now. Breaking API changes use versioned endpoints. Business rule changes are versioned internally. Event payloads are forward-compatible.

---

### 13. ENGINE DEPENDENCY RULES
To prevent tangled architecture, engines must follow strict dependency rules:

| Engine            | May Use                   | Must Not Use                  |
| ----------------- | ------------------------- | ----------------------------- |
| Completion Engine | Item Data                 | React, Database, UI           |
| Readiness Engine  | Completion + Capabilities | HTTP, UI                      |
| Confidence Engine | Suggestions + Identity    | Inventory, Pricing            |
| Suggestion Engine | Masters + History         | React Components              |
| Validation Engine | Rules                     | Rendering Logic               |
| Health Engine     | Events + Analytics        | Drawer State                  |

Each engine should be a pure business module that can be tested independently.

---

### 14. OBSERVABILITY & FINAL IMPLEMENTATION PRINCIPLE
**Observability:** Expose metrics like Average suggestion response time, Completion calculation duration, Quick Save latency, Duplicate warnings, etc.
**Final Principle:** Before writing any feature, answer:
1. Which state changes?
2. Which engine runs?
3. Which event is emitted?
4. Which audit record is created?
5. Which scores change?
6. Which API contract applies?
7. Which keyboard interaction must work?
8. Which automated tests need updating?
*If these cannot be answered, the feature isn't ready.*

---

## 📌 Final Architectural Review

We've reached a milestone where we should **stop writing Item-specific specifications**.
We have extracted something bigger than the Item module. We have designed the **Magnetar ERP Platform**.

The architecture we've created can power Customers, Suppliers, Employees, Warehouses, Assets, Vehicles, Projects, Manufacturing, CRM, and Finance using the same engines.

**Next Step Recommendation:**
Instead of creating "Part 8" for the Item document, we should create a new master document:
> **MAGNETAR ERP PLATFORM ARCHITECTURE**

This document will define the shared engines once, allowing every future module to inherit them natively.
