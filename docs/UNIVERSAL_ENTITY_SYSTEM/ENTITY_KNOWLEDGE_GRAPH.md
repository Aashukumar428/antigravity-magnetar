# Entity Knowledge Graph (EKG)

## 1. Core Philosophy

Traditional ERPs rely on isolated tables. A Category is a table. A Brand is a table. An Item is a table. The UI populates a dropdown by running `SELECT * FROM Categories`.

This forces the user to manually weave these entities together every time they create a record.

MAGNETAR operates on an **Entity Knowledge Graph (EKG)**. The graph maps the multi-dimensional relationships and historical correlations between master data. The UI queries the graph not for "all categories," but for "the probabilistic web of facts related to this intent."

## 2. The Graph Structure

Instead of static foreign keys, the EKG understands the semantic, historical weighting of relationships.

```mermaid
graph TD
    A(Dell Latitude 5450) -->|Intent Seed| B(Dell)
    A -->|Intent Seed| C(Laptops)
    
    B -->|Manufacturer| C
    B -->|Frequent Supplier| D(Ingram Micro)
    
    C -->|Belongs to| E(Electronics)
    C -->|Always uses UOM| F(Nos)
    C -->|Standard GST| G(18%)
    C -->|Standard HSN| H(847130)
    C -->|Requires| I(Serial Numbers)
    C -->|Requires| J(Inventory Tracking)
    
    D -->|Default Payment| K(Net 30)
    D -->|Warehouse Routing| L(Mumbai Central)
```

## 3. Powering Predictions (Eliminating Dropdowns)

Because the system possesses the graph, the Universal Entity Composer never presents an empty dropdown.

### Example Scenario:
1. User types **"Dell Laptop"** into the UEC.
2. The Prediction Pipeline hits the EKG.
3. The EKG identifies node `Dell` and node `Laptops`.
4. The EKG traverses the edges originating from those nodes.
5. The EKG returns a heavily weighted, probabilistic payload.

**Payload:**
* **Category:** "Electronics" (Confidence: 99% - edge `Laptops -> Belongs to -> Electronics`)
* **UOM:** "Nos" (Confidence: 100% - edge `Laptops -> Always uses UOM -> Nos`)
* **GST:** "18%" (Confidence: 99% - edge `Laptops -> Standard GST -> 18%`)
* **Brand:** "Dell" (Confidence: 99% - edge `Dell Latitude -> Intent Seed -> Dell`)

### The UI Response:
Instead of asking the user to manually click a dropdown, search for "Electronics", and select it—the Smart Field receives the Graph payload and **auto-fills** the data, displaying the confidence rings.

## 4. Expanding the Graph

The EKG is self-healing and self-expanding.

Every time a user creates an entity or records a transaction, edges are drawn or weighted.
* If a user creates 10 items in the "Stationery" category and manually assigns them a 12% GST rate, the edge `Stationery -> Standard GST -> 12%` gains weight.
* The 11th time a user creates an item in "Stationery", the UI will automatically infer 12% GST with high confidence.

## 5. Architectural Implementation

The EKG is abstracted away from the UI components. 

React components NEVER write graph queries. React components only call the `EntityPredictionPipeline`, which safely interfaces with the Graph backend, returning pure state data (`{ suggestion: "...", confidence: 95 }`) to the ViewModels.
