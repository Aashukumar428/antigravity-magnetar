# 📖 MAGNETAR ERP Item Engine Specification

## PART 1: FOUNDATION & CORE PHILOSOPHY

---

### 1. Vision

The Item Engine is **not** a CRUD page. It is the **foundation of the ERP**.

Every transaction in the ERP depends on Items:
`Quotation` → `Sales Order` → `Purchase Order` → `GRN` → `Invoice` → `Stock Movement` → `Manufacturing` → `GST` → `Reports` → `Analytics`

If the Item Engine is designed correctly, every other module becomes easier. If the Item Engine is poorly designed, every future module suffers. Therefore, the Item Engine is considered one of the core engines of Magnetar ERP.

---

### 2. Magnetar Philosophy

Everything in the Item Engine must follow these principles.

#### Principle 1: User enters minimum data. ERP creates maximum intelligence

Never ask the user to enter something that the ERP can infer.
*Example:* User types `Dell Latitude 5440`. ERP should automatically suggest `Category: Electronics / Laptop` instead of asking the user to search manually.

#### Principle 2: Never block the user

Most ERPs force users to complete large forms. Magnetar never blocks. If the user only knows `Item Name`, ERP should still allow creation. The remaining details can be completed later.

#### Principle 3: Everything should be progressively completed

Instead of asking for 60 fields today, ERP asks for `Name` today. Inventory tomorrow. Image later. GST later. Documents later. Users should feel progress, not pressure.

#### Principle 4: Every automation must remain editable

ERP may suggest `Category → Electronics`, but user always has the authority to change it. Automation assists. Automation never controls.

#### Principle 5: Every click must reduce future clicks

Whenever the user performs an action, ERP should learn from it.
*Examples of recently used:* Category, Brand, Warehouse, Price List, UOM, Supplier.

#### Principle 6: Everything should work without the mouse

Warehouse operators, inventory managers, and data entry operators should be able to create items using only the keyboard. Keyboard navigation is a first-class feature, not an afterthought.

#### Principle 7: Every screen should help the user

Instead of `Required Field`, show `Skipping this is okay. You can complete it later.` The ERP becomes a guide. Not an examiner.

---

### 3. What is an Item?

An Item is any entity that can participate in business transactions. There are two primary types:

#### Goods (Physical inventory)

*Examples:* Laptop, Chair, Football, Printer, Steel Rod.
*Characteristics:*

- Can be stocked
- Can move between warehouses
- Can have inventory
- Can have barcode, serial numbers, batch numbers

#### Services (Non-physical)

*Examples:* Installation, Repair, Consultation, Training, Freight.
*Characteristics:*

- No stock, no warehouse, no inventory movement
- Uses SAC instead of HSN
- Can have pricing, GST, and documents
*(Only these two creation paths should exist. No "Blank Item" option. The system decides capabilities based on type.)*

---

### 4. Item Lifecycle

Every item moves through stages:
`Idea` → `Quick Item` → `In Progress` → `Ready` → `Active` → `Discontinued` → `Archived`

- **Idea:** Not saved. Temporary UI state.
- **Quick Item:** Minimum information saved. Purpose: Allow rapid catalog creation. User should never lose work.
- **In Progress:** Some information completed. Still missing business information.
- **Ready:** Business information complete. Can safely participate in all transactions.
- **Active:** Actively used in ERP. Can appear in Sales, Purchase, Inventory, Reports, Manufacturing.
- **Discontinued:** Cannot be selected for new transactions. Historical data remains.
- **Archived:** Read-only. Preserved forever. Nothing is deleted.

---

### 5. Completion Engine

One of the most important engines. Every field contributes to completion.
*Example weights:*
Item Name (20%), Category (15%), Brand (10%), Price (15%), GST (10%), Inventory (20%), Media (5%), Description (5%).

Completion is calculated dynamically (e.g., `72%`). This value is stored. It is not recalculated every time unnecessarily.

---

### 6. Completion Status

Backend stores:

- `completion_score` (0–100)
- `completion_status` (`QUICK`, `IN_PROGRESS`, `READY`)

The UI may display friendlier labels like "Quick Item" or "Needs Completion," but the backend should keep stable internal status values.

---

### 7. Item Readiness

Completion ≠ Readiness.
*Example:* An item may have `90%` completion but Inventory is disabled. Therefore Readiness may be lower. Readiness evaluates whether the item is operational for business.

---

### 8. Capability-Based Design

Instead of exposing every field immediately, the ERP exposes capabilities (Inventory, Pricing, Tax, Media, Documents, Business Rules). Each capability is enabled only when needed. This dramatically reduces cognitive load.

---

### 9. Progressive Disclosure

The interface should never overwhelm.
*Initial experience:* `Choose Type` → `Enter Name` → `Save`
Only after creation should the ERP reveal advanced capabilities. This keeps the first interaction under **10 seconds**.

---

### 10. ERP Memory

The ERP should continuously learn. It remembers:

- Recently selected categories, brands, UOMs, warehouses
- Frequently paired category-brand combinations
- Preferred price lists
The next item becomes progressively faster to create.

---

### 11. Human Assistance Model

Every suggestion generated by the ERP should include confidence.
*Example:* `Category: Laptop (98%)` | `Brand: Dell (96%)` | `SKU: LAP-DEL-00452 (99%)`
Confidence is visual guidance. Not enforcement. The user always has the final choice.

---

### 12. Zero Fear Data Entry

The ERP should remove anxiety.
Instead of `You must fill GST.`, use `You can skip GST for now. Configure it before invoicing.`
Instead of `Inventory Required.`, use `Inventory tracking can be enabled later.`
The user should never feel trapped.

---

### 13. The North Star Metric

Every design decision should answer one question:
> **Can a first-time user create a usable item in under 10 seconds without training?**

If the answer is **no**, redesign the workflow.
If the answer is **yes**, then the workflow aligns with Magnetar's philosophy.
