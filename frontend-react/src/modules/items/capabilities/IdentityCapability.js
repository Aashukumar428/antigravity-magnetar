import { Capability } from "./BaseCapability";

export class IdentityCapability extends Capability {
  calculateReadiness() {
    let score = 0;
    const missing = [];

    if (this.draft.itemName) score += 50;
    else missing.push("Item Name");

    if (this.draft.category) score += 25;
    else missing.push("Category");

    if (this.draft.uom) score += 25;
    else missing.push("UOM");

    return { score, missing };
  }

  validate() {
    const r = this.calculateReadiness();
    return { isValid: r.score === 100, errors: r.missing, warnings: [] };
  }

  serialize() {
    return {
      itemName: this.draft.itemName,
      category: this.draft.category,
      uom: this.draft.uom,
      brand: this.draft.brand,
      sku: this.draft.sku,
    };
  }
}
