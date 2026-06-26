/**
 * Entity Action Registry
 * 
 * Central dictionary for UI actions. 
 * UI asks this registry what buttons to render.
 */
export class ActionRegistry {
  static getActionsFor(entityType, state, permissionEngine) {
    const actions = [];
    
    // Core Actions
    actions.push({ id: "save", label: "Quick Save", intent: "QUICK" });
    actions.push({ id: "save_proper", label: "Proper Save", intent: "PROPER" });
    
    // Contextual Actions based on permissions
    if (permissionEngine.canExecute("Archive") && state !== "Archived") {
      actions.push({ id: "archive", label: "Archive", variant: "danger" });
    }

    if (permissionEngine.canExecute("Duplicate")) {
      actions.push({ id: "duplicate", label: "Duplicate", variant: "secondary" });
    }

    return actions;
  }
}
