import { Capability } from "./BaseCapability";

export class InventoryCapability extends Capability {
  calculateReadiness() {
    if (!this.draft.trackInventory || this.draft.itemType === "SERVICE") {
      return { score: 100, missing: [] };
    }
    // Simplified for now
    return { score: 100, missing: [] };
  }

  validate() {
    const r = this.calculateReadiness();
    return { isValid: r.score === 100, errors: r.missing, warnings: [] };
  }
}
