import { Capability } from "./BaseCapability";

export class PricingCapability extends Capability {
  calculateReadiness() {
    if (!this.draft.addPricing) return { score: 100, missing: [] };
    
    if (this.draft.sellingPrice) {
      return { score: 100, missing: [] };
    }
    return { score: 0, missing: ["Selling Price"] };
  }

  validate() {
    const r = this.calculateReadiness();
    return { isValid: r.score === 100, errors: r.missing, warnings: [] };
  }
}
