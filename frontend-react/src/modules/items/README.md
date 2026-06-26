# Item Module (Magnetar OS)

## Purpose
The Item Module manages the core product, service, and asset catalog for the entire ERP. It acts as the "Goods Identity Provider" for all other modules (Inventory, Sales, Purchase). 

## Architecture
This module is designed strictly following domain-driven principles. It does NOT own generic platform UI, but it DOES own its business logic and business-specific UI components.
We use a **Strangler Fig** approach to continually decompose the `ItemDrawer.jsx` orchestrator into highly focused business sections.

## Folder Structure
```text
modules/items/
├── components/          # Shared components strictly used by Items
│   ├── sections/        # High-level business slices of the Drawer
│   └── SearchableSelect.jsx
├── hooks/               # (Reserved) For module-scoped state logic
├── ItemModuleConfig.js
├── ItemModuleConstants.js
├── ItemModulePermissions.js
├── ItemModuleRoutes.js
└── ItemModuleValidation.js
```

## Business Flow
1. **Quick Create**: Users begin item creation via a low-friction 3-step carousel (Template -> Identity -> Pricing).
2. **Advanced Entry**: Complex configurations (Tax, Inventory, Media) are handled in the full drawer view.
3. **Readiness Score**: An Item is never strictly "incomplete". Instead, it has a 0-100% Readiness Score. Other modules rely on this score to permit/deny usage (e.g., Sales module requires 100% Tax Readiness).

## Future Extraction Candidates
- **SearchableSelect**: Currently isolated here because of the "Rule of Three" (do not extract to `platform` until 3 modules need it).
- **Setup Carousel UI**: The underlying wizard container logic should eventually become a `platform/components/wizard` primitive.
- **Drawer State Engine**: Currently, state logic is inline in `ItemDrawer.jsx`. It will be moved to `useItemState` and `useItemCompletion`.

## Known Technical Debt
- **Health Panel Logic**: `ItemHealthPanel` calculation logic currently resides inside `ItemDrawer.jsx`. It must be decoupled into a dedicated Completion Engine.
- **Form State**: `formData` is passed deeply via props instead of a module-level context/state machine.
