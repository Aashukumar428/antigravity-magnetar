# 🏛 MAGNETAR ERP Item Engine Specification

## PART 6: DATABASE & BACKEND ARCHITECTURE

> **Purpose:** This document defines how the backend should think. The frontend is only a viewer. Business intelligence belongs to the backend.

---

### 1. BACKEND PHILOSOPHY
One sentence rule that should never be broken:
> **Frontend renders. Backend decides. Database remembers.**

---

### 2. LAYERED ARCHITECTURE
Each layer has exactly one responsibility. Nobody skips layers.
`React UI` → `API` → `Controller` → `Application Service` → `Domain Service` → `Business Engines` → `Repository` → `Database`

---

### 3. DATABASE PHILOSOPHY
The database is **not just storage**; it is the company's memory. Everything should be recoverable.
- **Hard Delete:** Never.
- **Logical Deletes Only:** `ACTIVE`, `INACTIVE`, `ARCHIVED`, `DELETED` (logical).

---

### 4. ITEM DATABASE STRUCTURE
Instead of a single `items` table with 100 columns, use small, modular tables with clear responsibilities:
- `items` (Identity)
- `item_completion` (Progress)
- `item_capabilities` (Capabilities)
- `item_media` (Images)
- `item_documents` (Documents)
- `item_prices` (Pricing)
- `item_history` (Timeline)
- `item_events` (Events)
- `item_drafts` (Recovery)
- `item_locks` (Collaboration)

---

### 5. ITEM TABLE (Identity Core)
Contains only identity. Never inventory, pricing, or media. Answers the question: *"WHO is this Item?"*

**Columns:**
- `item_id`, `company_id`, `item_type`, `item_name`, `sku`
- `category_id`, `brand_id`, `unit_id`
- `state`, `completion_score`, `readiness_score`, `confidence_score`, `health_score`
- `created_by`, `updated_by`, `timestamps`
*(Nothing more).*

---

### 6. ITEM CAPABILITIES & COMPLETION
- **Item Capabilities:** Stores enabled business capabilities (e.g., Inventory, Tax, Pricing). Each capability becomes one row. Never use one boolean column per feature. Normalized tables scale when you eventually have 40+ capabilities.
- **Item Completion:** Stores `completion_score`, `readiness_score`, `confidence_score`, `health_score`, `last_calculated_at`. Calculated by engines, never manually updated.

---

### 7. EVENTS, HISTORY, DRAFTS & LOCKS
- **Event Table:** One of the most important tables. Every business action creates an event (e.g., `ITEM_CREATED`, `PRICE_UPDATED`). Consumed by Timeline, Audit, Analytics, Notifications, and AI.
- **History Table:** Stores immutable before/after snapshots (e.g., Brand `Dell` → `HP`) with Reason, Who, When, Request ID.
- **Draft Table:** One row per User per Item. Purpose is recovery (temporary state). Never overwrites the Item.
- **Lock Table:** Soft locks for multi-user editing. Contains `Item`, `User`, `Opened At`, `Heartbeat`, `Expires`.

---

### 8. BACKEND LOGIC LAYERS
- **Repositories:** Talk SQL only. No business rules. (`find`, `save`, `update`, `archive`).
- **Application Services:** Coordinate use cases (`Create Item` → `Identity Engine` → `Validation` → `Save` → `Event` → `Return DTO`). No SQL.
- **Domain Services:** Pure business logic (`CompletionEngine.calculate()`). Independent of Express, React, or PostgreSQL.
- **Event Bus:** Everything important becomes an event. Nobody calls each other directly. Loose coupling.

---

### 9. API & RESPONSE DESIGN
**Endpoints:** Resource-oriented. Avoid action-style endpoints (`/createItem`).
- `POST /items`
- `PATCH /items/{id}`
- `GET /items/{id}`
- `GET /items`
- `DELETE /items/{id}` (Soft delete)
- `PATCH /items/{id}/capabilities/inventory`

**Response Format:** Predictable structure.

```json
{
  "success": true,
  "data": {},
  "warnings": [],
  "suggestions": [],
  "meta": {
    "completion": 72,
    "readiness": 54,
    "confidence": 98
  }
}
```

**Error Format:** Structured errors with actionable guidance. Never raw SQL errors.

```json
{
  "success": false,
  "error": {
    "code": "SKU_ALREADY_EXISTS",
    "message": "The selected SKU already exists.",
    "suggestions": ["LAP-DEL-00452", "LAP-DEL-00453"]
  }
}
```

---

### 10. TRANSACTIONS & PERMISSIONS
- **Transactions:** One business action = One database transaction. E.g., Quick Save must create the Item, Timeline Event, Audit Record, and Completion Snapshot. All succeed or none succeed.
- **Permissions:** Backend guarantees permissions. Never hide logic only in the frontend.

---

### 11. PERFORMANCE TARGETS & STRATEGY
- **Budgets:** Identity search <100ms, Drawer open <250ms, Quick Save <300ms, Suggestion API <150ms, Completion calculation <20ms.
- **Indexing:** Index `sku`, `item_name` (full text), `category_id`, `brand_id`, `company_id`, `state`, `completion_score`, `updated_at`. *Do not index everything; indexes have a write cost.*
- **Cache:** Cache Category/Brand suggestions, recent values, and Company rules. Do *not* cache Completion, Drafts, Timeline, or Stock.

---

### 12. AUDIT & LOGGING
- **Audit:** Every change records User, Time, Old value, New value, Source, Request ID. Invaluable for compliance.
- **Logging:** Structured logging. Every request gets `request_id`, `user_id`, `company_id`, `item_id`. No `console.log()`.

---

### 13. IMPORTS & FUTURE READINESS
- **Import Engine:** CSV/Excel imports must still pass Validation, SKU generation, Completion calculation, and Event/Audit creation. Consistency matters more than speed.
- **Future Readiness:** The backend must have extension points for AI, Barcode, OCR, Manufacturing, Variants, Multi-language, Mobile Sync.

---

### 14. 🚨 ARCHITECTURAL DECISION: ERP Feature Registry
A final core concept alongside the Capability Registry and Event Bus.
Every major feature (Barcode, AI, QR, Rental) is registered with: `Feature ID`, `Display Name`, `Status`, `Required Permissions`, `Required Capabilities`.
The frontend reads this registry to instantly gray out features or show tooltips, preventing scattered `if (featureEnabled)` logic.

---

## Final Recommendation Before Part 7
At this stage, **stop designing new architecture**. We have reached a point where adding more concepts risks making the system more complex than it needs to be.

The remaining parts will focus strictly on executable engineering assets:
1. Complete API contracts
2. Frontend state machine
3. Testing specification
4. Performance and scalability guide
5. Coding standards for Magnetar ERP
