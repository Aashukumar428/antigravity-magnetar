# MAGNETAR ENTITY CONTRACT V2

## Purpose
This document is the **Constitution** for all entities in the Magnetar Business OS. 
An "Entity" is any core business object: Item, Customer, Supplier, Warehouse, Employee, Asset.

**Magnetar Law #1:** 
> Every business entity must feel familiar after the user learns one of them.

---

## 1. The Engine and Capabilities Pattern
We no longer think in "UI Sections." We think in **Business Capabilities.** Capabilities can exist independently of the UI (e.g. for API, mobile apps, Excel imports).

### `DraftEngine`
The central conductor for an entity (e.g., `ItemDraftEngine`). It delegates work to Capabilities and manages Readiness, State, and Confidence.

### Core Capabilities
Regardless of the underlying data, all entities expose standard capabilities:
1. **`IdentityCapability`**: The core defining attributes (Name, SKU / Name, Tax ID).
2. **`PricingCapability`**: Cost, Selling Price, Multi-currency.
3. **`InventoryCapability`**: Tracking stock vs non-inventory logic.
4. **`TaxCapability`**: GST computation logic, exemptions.
5. **`MediaCapability`**: Managing images, docs, and assets.
6. **`ValidationCapability`**: Separation of "Quick Save" vs "Proper Save".
7. **`CompletionCapability`**: Mathematics of entity readiness scores.

---

## 2. Universal Entity API Concepts

### `Completion()` / `Health()`
*No entity is ever "incomplete". It has a readiness score.*
- Calculates readiness 0-100%
- Returns missing fields
- Determines downstream use.

### `Events()` / `Timeline()`
*A universal timeline of everything that happened to this entity.*
- E.g., Created, Updated, Price Changed, Address Added.

### `Permissions()`
*Granular access control.*
- View, Edit, Delete, Approve.

### `Search()` & `Preview()`
*How the entity represents itself in platform components.*
- **SearchableSelect**: `{ label, value, subLabel, image }`.
- **Item360Panel**: The "Full View" read-only panel.

---

## 3. Suggestion Engine & Confidence
*Magnetar is intelligent, not just a digital ledger.*

### Suggestion Engine
A module that auto-fills capability fields based on partial input.
- E.g. Typing "Basketball" suggests Category: Sports, Brand: Nivia, GST: 18%.

### Confidence
The system scores its own automated suggestions (0-100%).
The UI uses this to render visual cues (Green, Yellow, Red) for the user to review.

---

## 4. Universal Metadata
Every entity draft MUST include standard metadata to operate within the Business OS:
```ts
draft.meta {
    id,
    createdAt,
    updatedAt,
    createdBy,
    updatedBy,
    version,
    saveMode,      // "QUICK" | "PROPER"
    completion,    // 0-100
    confidence,    // 0-100
    source,        // "WEB" | "MOBILE" | "IMPORT" | "API"
    state
}
```

---

## 5. State Machine
*A universal lifecycle for all entities. We do not use multiple booleans (`isSaved`, `isComplete`), we use strict state transitions.*
```mermaid
stateDiagram-v2
    [*] --> Draft : User starts Creation
    Draft --> QuickSaved : Required fields filled (Basic Save)
    QuickSaved --> Draft : User edits and makes dirty
    QuickSaved --> ReadyForCompletion : Minimum fields to use in ERP (e.g. Sales)
    ReadyForCompletion --> Complete : 100% Readiness achieved
    Complete --> Archived : Soft Deleted / Retired
    QuickSaved --> Archived
```

---

## Implementation Rule
When building a new module, the developer MUST implement:
1. `DraftEngine.js`
2. Capabilities (`IdentityCapability.js`, `PricingCapability.js`, etc.)
3. `Draft.js` (including metadata)
4. The Standard Drawer UI which consumes the Engine.
