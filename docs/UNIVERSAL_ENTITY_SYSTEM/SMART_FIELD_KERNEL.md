# Smart Field Kernel

## 1. The Interaction Primitive

The Smart Field Kernel is the singular React component used across MAGNETAR to resolve Foreign Key relationships, Enums, and Master Data lookups. It completely replaces `<select>`, `<datalist>`, and custom search-and-select modals.

It is designed to handle **100% of data entry without the user touching a mouse.**

## 2. Core Capabilities

### A. Search & Prediction (Real-time Filtering)
* **Behavior:** Acts as a text input by default. As the user types, it debounces and asynchronously fetches results from the Backend / Mock Repository.
* **Prediction Priority:** If the pipeline returns a high-confidence prediction before the user types, the field pre-fills the input (as a ghost-text or a removable chip) and displays a confidence ring.

### B. The "Red Alert" Inline Creation Pattern
* **Behavior:** If the user types a value that does not exist in the database (e.g., "Industrial Robotics"), the field does not trigger an external modal.
* **State Machine Transition:** The field transitions internally from `SEARCHING` → `NOT_FOUND` → `READY_TO_CREATE`.
* **Action:** The dropdown renders a prompt: `Press Enter to create "Industrial Robotics"`. Pressing Enter instantly creates the node in the EKG and sets it as the selected value. No break in typing flow.

### C. Confidence Scoring (Visual Rings)
* Predictions must visually indicate system confidence to build user trust.
* **Green Ring:** >90% confidence (e.g., deterministic rule or extremely heavy historical weight).
* **Yellow Ring:** 50-89% confidence.
* **No Ring:** Manual user input / standard search result.

### D. Keyboard Flow Mastery
The field is optimized for power users.
* **Tab:** Accept the highest-confidence prediction (if present) and move to the next field.
* **Enter:** Open the dropdown, execute a search, or execute Inline Creation.
* **Up / Down Arrows:** Navigate search results.
* **Escape:** Revert to the original value / close dropdown.

### E. Backend / Offline Interoperability
The kernel implements the Repository Pattern. The React component itself has no knowledge of whether it is talking to a local `mockItems.js` array or a live PostgreSQL database. It accepts an `entityRepository` prop that implements a standard Promise-based interface (`searchDistinct`, `validate`, `create`).

### F. Permissions & Security
If a user lacks the RBAC permission to create a new Category, the Inline Creation "Red Alert" state is disabled. The UI instead presents an empathetic error: `Category not found. You do not have permission to create Master Data. Please select an existing option.`

### G. Accessibility & Audit Logging
* **A11y:** Fully compliant with ARIA combobox standards. Screen readers announce predictions, confidence scores, and inline creation availability.
* **Audit:** Every change via the Smart Field fires a standardized action payload to the Business Pipeline, enabling historical timelines (e.g., `"Changed Category from Office Supplies to Electronics at 14:03"`).
