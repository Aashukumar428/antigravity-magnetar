# Universal Entity Composer (UEC)

## 1. Core Philosophy

The Universal Entity Composer (UEC) replaces the traditional concept of "Forms" in MAGNETAR. 

Historically, ERPs build a distinct form for every master data entity (e.g., an Item Form, a Customer Form, a Warehouse Form). These forms operate sequentially: users move from field to field, manually answering deterministic questions.

The UEC shifts this paradigm. Rather than forms, the UEC provides a single, unified Interaction Engine. The user provides an **Intent** (e.g., "Dell Latitude 5450"), and the Composer leverages the Entity Knowledge Graph to predict, infer, and auto-populate the remaining data map.

## 2. Universal Principles

### A. The Single Field Doctrine
Every entity relationship is resolved through **one intelligent text field** (The Smart Field Kernel).
* No native browser `<select>` dropdowns.
* No distinct "Add New" modals or separate pages.
* No search popups.
Typing filters the graph. Hitting `Enter` resolves the entity, creating it inline if it does not exist.

### B. Vertical Pipeline Flow
The UEC does not utilize horizontal tabs (e.g., Overview, Pricing, Inventory) during entity creation. Horizontal tabs scatter cognitive load and force the user to build a mental map of what field lives where.
During creation, the UEC strictly enforces a **Progressive Vertical Flow**. Data surfaces continuously as the user scrolls downwards. Tabs are reserved strictly for the `EDIT` state, where users need random access to disparate data blocks.

### C. System-Agnostic Engine
The Composer itself contains no hardcoded business logic regarding Items, Customers, or Employees. 
Instead, it takes a **Configuration Map**:
```json
{
  "entity": "ITEM",
  "primaryIntentField": "Item Name",
  "pipelineDependencies": ["Category", "Brand", "SKU", "UOM"]
}
```
The Composer uses this map to render the exact same Interaction UI, regardless of what entity is being created.

## 3. Supported Entity Types

The UEC acts as the insertion layer for all 50+ master entities in MAGNETAR.

| Entity Type | Intent Seed | Predicted / Derived Fields |
| :--- | :--- | :--- |
| **Item** | Item Name | Category, Brand, SKU, UOM, GST, HSN |
| **Customer** | Business Name | GSTIN, Billing Address, Payment Terms, Credit Limit |
| **Supplier** | Business Name | Category (Vendor Type), Payment Terms, Default Currency |
| **Employee** | Full Name | Department, Designation, Base Salary, Employee ID |
| **Warehouse**| Location / Name| Bin Schema, Manager, Capacity |

## 4. Progressive Disclosure

The UEC never overwhelms the user with a 50-field wall of inputs.
1. **The Quick Build**: The user is asked for the bare minimum (The Intent Seed). 
2. **The Pipeline Reaction**: The UEC triggers the Prediction Engine.
3. **The Yield**: The UEC yields a populated vertical stack of derived properties. 

Fields that hold low historical prediction confidence are surfaced for manual override. Fields with 99%+ deterministic confidence (e.g., Laptops use "Nos" as UOM) are silently auto-filled with a green checkmark, only receiving user attention if they explicitly choose to Tab into them and override.

## 5. Graceful Exits & Morale

The UEC understands that enterprise data entry is exhausting.
If a user hits `Cmd + Enter` while a Customer profile is only 40% complete, the UEC does not throw a native browser alert `ERROR: MISSING FIELDS`.

Instead, it invokes the **Message Registry** to provide a contextual, empathetic exit:
> *"This Customer profile is 40% complete. Missing: GSTIN, Credit Limit. Save now and finish later?"*

This ensures the user never feels punished by the software.
