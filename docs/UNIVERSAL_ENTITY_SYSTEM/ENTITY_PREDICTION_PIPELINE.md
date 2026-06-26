# Entity Prediction Pipeline

## 1. Core Rule

**The UI must never invent values.**

A production ERP is a mission-critical system of truth. If a UI component hardcodes a mock value (e.g., `const sku = "DEL-ACC"`), it breaches the fundamental contract of the software. Every value visible on the screen must originate from data, history, or explicit deterministic business rules.

## 2. The Pipeline Flow

The Entity Prediction Pipeline is the mechanism that bridges raw User Input to Intelligent UI State. It executes synchronously (or via fast async lookups) on every keystroke that modifies the Intent Seed.

```
[1] User Input
    ↓
[2] Intent Detection
    ↓
[3] Entity Knowledge Graph (EKG)
    ↓
[4] Historical Data Aggregation
    ↓
[5] Business Rules Engine
    ↓
[6] Confidence Engine
    ↓
[7] Suggested Values Map
    ↓
[8] UI (Smart Fields)
```

## 3. Stage Details

### Stage 1: User Input
The user types into the primary input field (e.g., "Nivia Football"). The UI debounces the input and dispatches a pipeline request.

### Stage 2: Intent Detection
The Pipeline tokenizes the input. Stop words are stripped. Core nouns and proper nouns are extracted. 
*Tokens: `["nivia", "football"]`*

### Stage 3: Entity Knowledge Graph
The tokens are fired against the EKG to retrieve connected nodes. The graph identifies that `nivia` strongly maps to a Brand node, and `football` maps to a Category node (Sports).

### Stage 4: Historical Data Aggregation
The pipeline looks at historical transactions and master tables. It queries: *What attributes do items containing these tokens usually have?*
It finds 40 items in the database. 38 of them use the `Nos` UOM. 40 of them use an `SPT-NIV` SKU prefix.

### Stage 5: Business Rules Engine
Deterministic constraints are applied. For example, if the user selected "Service" as the Item Type, the Business Rules Engine forces Inventory Tracking to `false` and invalidates any SKU predictions that do not fit the Service SKU pattern.

### Stage 6: Confidence Engine
Statistical probabilities are converted into UX signals.
* If 38 out of 40 items use `Nos` (95%), the Confidence Engine flags this prediction as `HIGH` (Green Ring).
* If 22 out of 40 items use `12%` GST, and 18 use `18%` GST (55%), the Engine flags this as `LOW` (Orange/Blue Ring).

### Stage 7: Suggested Values Map
The pipeline outputs a strict JSON interface back to the UI.

```json
{
  "category": { "suggestionValue": "Sports", "score": 98 },
  "brand": { "suggestionValue": "Nivia", "score": 99 },
  "uom": { "suggestionValue": "Nos", "score": 95 },
  "skuSeries": { "suggestionValue": "SPT-NIV", "score": 100 }
}
```

### Stage 8: UI
The Smart Fields consume the map. The fields auto-fill or display ghost-text placeholders based on the data, and render the exact confidence rings provided by the map. The UI remains completely stateless regarding business logic.
