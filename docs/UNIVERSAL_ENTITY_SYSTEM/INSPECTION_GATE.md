# Visionary Inspection Gate

## 1. The Directive

The Visionary is not a QA engineer. The Visionary inspects the **Experience** of the software, not the **Engineering**. 

Under no circumstances should the Visionary be asked to inspect a feature, screen, or workflow that crashes, errors, or fails to meet baseline production-grade engineering standards.

## 2. The Absolute Inspection Checklist

Before Antigravity (or any engineering agent) is allowed to ask the Visionary for manual inspection, **ALL** of the following gates must be independently verified and passed:

### A. Compilation & Syntax
- [ ] `npm run build` executes with zero errors.
- [ ] Zero unresolved imports or undefined variable references in the codebase.
- [ ] All newly introduced components and functions are correctly exported and imported.

### B. Runtime Stability
- [ ] Zero React runtime errors (e.g., white screens of death, "undefined is not a function").
- [ ] Zero `console.error` logs during a complete "Happy Path" walkthrough of the feature being reviewed.

### C. Architectural Integrity
- [ ] No hardcoded prototype strings (e.g., `const sku = "DEL-ACC"`). Every value must originate from the Entity Knowledge Graph, historical data arrays, or explicit business rules.
- [ ] All predictions are derived dynamically from data patterns, never invented by the UI.
- [ ] The feature strictly adheres to the "Universal Entity Composer" and "Single Field Doctrine" patterns (no legacy form behaviors unless explicitly authorized).

### D. Interaction Completeness
- [ ] Keyboard navigation is fully verified (Tab moves forward logically, Enter confirms actions, Escape cancels/closes popups).
- [ ] "Red Alert" inline creation flows are fully wired up and functional (pressing Enter actually creates the node).

## 3. Failure Protocol

If *any* gate fails during internal verification:
1. Do not ask the Visionary for an inspection.
2. Do not show screenshots of broken functionality asking for "advice."
3. Internally debug the failure.
4. If absolutely stuck, report *only the failing engineering gate* to the Chief Architect for architectural resolution.
