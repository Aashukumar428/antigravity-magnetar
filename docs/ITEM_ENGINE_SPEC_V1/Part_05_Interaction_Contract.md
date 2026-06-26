# 🏛 MAGNETAR ERP Item Engine Specification

## PART 5: ITEM UI & INTERACTION CONTRACT

> **This document defines every interaction inside the Item Workspace.**
> After this document is complete, a frontend developer should never have to guess what happens, what animates, what gets disabled, what backend API fires, what state changes, or where keyboard focus goes. Everything is defined.

---

### 1. UNIVERSAL UX PRINCIPLES
Every interaction follows these principles:
1. **The user should never wonder "What happened?"** Every action produces visible feedback.
2. **The UI never freezes.** Loading → Skeleton or Optimistic UI.
3. **Never surprise the user.** Every automatic action must be understandable.
4. **Never move UI unexpectedly.** Height may expand. Width may squeeze. Nothing jumps.
5. **Animations explain.** They never decorate.

---

### 2. PAGE LOAD
User opens Items. Immediately: `Layout` → `Skeleton KPI` → `Skeleton Toolbar` → `Skeleton Table` → `API` → `Fade In`
*No spinner. Never a blank page.*
**Animation:** 200ms Fade.

---

### 3. GOODS / SERVICES SWITCH
User clicks Services.
- **UI:** Blue slider moves. Table fades. KPIs update. Search scope changes. Drawer closes if open. Filter chips remain only if compatible.
- **Backend:** `GET /items?type=service`
- **Animation:** Table Fade 180ms. No page refresh.

---

### 4. NEW ITEM BUTTON
User clicks `+ New Item`.
- **Immediately:** Table Squeezes (250ms), Drawer Slides (250ms). Both animations start simultaneously, not sequentially.
- **Keyboard:** Focus moves to `Goods Card`.

---

### 5. ITEM TYPE SELECTION
Screen shows `Goods` & `Service` cards.
- **Hover:** Card Elevates, Shadow, Border Blue, Icon Slightly Scales (1.03).
- **Selected:** Blue Border, Blue Glow, Checkmark.
- **Keyboard:** Arrow keys to move, Enter to select.
- **Continue Button:** Initially Disabled. Enabled only after selection.

---

### 6. PROGRESS BAR
This becomes one of Magnetar's signatures.
`Identity` ━━━━ `Business` ━━━━ `Inventory` ━━━━ `Media` ━━━━ `Ready`
- **Rules:** Node Gray (Idle) → Current (Blue) → Completed (Green) → Blocked (Orange) → Critical (Red).
- **Animation:** The connecting line fills smoothly in 220ms. Progress NEVER jumps.

---

### 7. ITEM NAME FIELD
- **Focus:** Blue Ring, Floating Label (Smooth).
- **Typing:** Immediately after the FIRST CHARACTER, the ERP starts observing. Local Engines start first, NOT the API.
  - 2 Characters: Duplicate Engine starts.
  - 3 Characters: Category, Brand, and Recently Used Engines start.
  - 5 Characters: SKU and Relationship Engines start.
- **Suggestions:** Appear inline below the field. Never a popup.
- **Duplicate:** Yellow Card (Not Red).
- **Auto Updates:** Category, Brand, and SKU update instantly without loading. Everything feels instant.

---

### 8. CATEGORY & BRAND FIELDS
- **Component:** Searchable Dropdown.
- **Typing "Lap":** Dropdown shows Suggested (`Laptop 98%`), Recent, and All.
- **Keyboard:** Arrow Keys navigate, Enter selects, Tab moves to Brand.
- **Selection:** Background changes to Light Green. Confidence (98%) appears as a Tiny Badge on the right side.

*(Brand behaves exactly the same for consistency).*

---

### 9. SKU FIELD
This is different. The user never starts typing the SKU. The SKU already contains Suggestions (`LAP-DEL-00452 99%`).
- **Dropdown:** Contains Reasons (Generated from Laptop, Dell, Sequence 452).
- **Manual Entry:** Bottom option `Use Manual SKU`. If manual, Field Border becomes Orange, and a tiny `Manual` badge is always visible.

---

### 10. INLINE ADD
Category, Brand, Warehouse, UOM, Price List have a bottom `+ Add New` option.
- Opens a Mini Drawer (Not Modal) to never lose context.
- **Save:** Dropdown Refreshes → Auto Selects → Continue Typing.

---

### 11. CAPABILITY CARD
- **Collapsed:** `Inventory` (Track Warehouses, Stock, Alerts) `[Enable]`
- **Hover:** Shadow.
- **Enable:** Toggle Slides → Card Expands → Fields Slide Down → Cursor focuses on Opening Stock.
- **Disable:** Fields Collapse → Values Preserved (Not deleted). Very important.

---

### 12. READINESS PANEL
Top Horizontal Accordion.
- **Collapsed:** `Item Readiness 72%`
- **Expand:** `✓ Identity`, `✓ Pricing`, `⚠ Inventory`, `⚠ GST`, `✓ Media`
- **Click:** Clicking `Inventory` opens the Inventory Card, scrolls to it, and focuses.

---

### 13. SAVE BUTTONS & QUICK SAVE
Dynamic buttons based on state:
- **Draft:** `Save Draft`, `Quick Save`
- **Identity:** `Quick Save`, `Quick Save & Continue`
- **Ready:** `Save`, `Activate`
- **Active:** `Save Changes`
*(Buttons animate. Never disappear suddenly).*

**Quick Save Action:**
User Clicks → Button Loading → Completion Circle Starts Animation → API `POST /items`.
- **Optimistic:** Drawer Morph Starts.
- **Failure:** Morph Stops, Drawer Returns, Fields Preserved, Retry Button shown.

---

### 14. DRAWER MORPH & COMPLETION CIRCLE
**Drawer Morph:** One fluid animation. Identity Card shrinks and slides up → Capability Cards fade up → Readiness expands → Completion Circle appears. Feels natural.

**Completion Circle:** Same Component Everywhere (Table, Drawer, Analytics, Search, Reports). Never duplicate.

---

### 15. UNSAVED CHANGES & DRAWER CLOSE
- **User hits ESC:** Modal `Unsaved Changes` (`Continue Editing`, `Save Draft`, `Discard`). Arrow keys navigate buttons, Enter selects.
- **Drawer Close:** If Clean → Close. If Dirty → Unsaved Modal. *Never use a browser alert.*

---

### 16. TABLE ROW & CONTEXT MENU
- **Hover:** Action Icons Fade.
- **Click:** Drawer Opens.
- **Double Click:** Quick Edit.
- **Right Click:** Context Menu (`View`, `Edit`, `Duplicate`, `Deactivate`, `Archive`, `Timeline`, `Analytics`). *Permission aware.*

---

### 17. PAGINATION
Sticky. Rows Scroll. Never the whole page. Preferences remembered (20, 50, 100, 200).

---

### 18. KEYBOARD CONTRACT
This is mandatory. Keyboard focus is always visible with a consistent focus ring. No interaction should require a mouse.

| Key                  | Action                                                                 |
| -------------------- | ---------------------------------------------------------------------- |
| Tab                  | Next logical field                                                     |
| Shift+Tab            | Previous logical field                                                 |
| Enter                | Confirm current selection / move forward                               |
| Arrow ↑↓             | Navigate dropdown/options                                              |
| Arrow ←→             | Move between Goods/Service cards and progress nodes (where applicable) |
| Esc                  | Close dropdown, then drawer (with confirmation if dirty)               |
| Ctrl/Cmd + S         | Save current item                                                      |
| Ctrl/Cmd + Shift + S | Save Draft                                                             |
| Ctrl/Cmd + Enter     | Save & Continue                                                        |
| Alt + N              | New Item                                                               |
| F2                   | Edit selected item                                                     |
| Delete               | Archive/Deactivate (permission + confirmation required)                |

---

### 19. ACCESSIBILITY CONTRACT
Accessibility is not an optional enhancement. It is part of the product.
- Visible keyboard focus.
- ARIA labels where appropriate.
- Sufficient color contrast (don't rely on color alone).
- Screen reader-friendly status messages for save, errors, and completion updates.
- Click target of at least 44×44 px for touch devices.
- Tooltip content available through keyboard as well as mouse where it affects workflow.

---

### 20. ERROR EXPERIENCE
Never show generic failures. The user should leave every error knowing exactly what happened and what to do next.

**Instead of Validation Error:**
`SKU already exists. Suggested alternatives have been generated. [Use Suggestion] [Keep Editing]`

**Instead of Network Error:**
`Changes couldn't be synced right now. Your work is safe locally and will retry automatically. [Retry Now]`

---

### 21. MICRO-INTERACTION STANDARDS
All animations should use the same easing curve to create a consistent feel.

| Interaction                | Duration                  |
| -------------------------- | ------------------------: |
| Hover                      |                120-150 ms |
| Focus ring                 |                    120 ms |
| Dropdown open              |                    180 ms |
| Drawer open/close          |                    250 ms |
| Table squeeze              | 250 ms (sync with drawer) |
| Progress update            |                    220 ms |
| Capability expand/collapse |                    220 ms |
| Toast                      |                 2.5-3 sec |
| Skeleton fade              |                180-200 ms |

---

### 22. GOLDEN RULES OF THE ITEM UI
Every interaction must satisfy these questions:
1. **Did the user receive immediate feedback?**
2. **Can the action be completed without unnecessary typing?**
3. **Can the same task be completed entirely with the keyboard?**
4. **Does the UI preserve context?**
5. **Will the user understand why the ERP suggested something?**
6. **Can the user safely stop and continue later?**
7. **Did the interface reduce work instead of creating it?**

*If any answer is **No**, the interaction should be redesigned.*

---

## 🚨 Architectural Review Checkpoint
This concludes the **interaction contract**. The product vision is mature.
The remaining documentation will shift strictly toward **Implementation Artifacts**:
1. Database schema refinements
2. Complete API contract
3. Frontend state model
4. Backend services and event contracts
5. Testing matrix
6. Performance budgets and scalability targets
