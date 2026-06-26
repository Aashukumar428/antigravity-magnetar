import { Capability } from "./BaseCapability";

export class TaxCapability extends Capability {
  calculateReadiness() {
    if (!this.draft.addTax) return { score: 100, missing: [] };
    
    // Simplified for now
    return { score: 100, missing: [] };
  }

  validate() {
    const r = this.calculateReadiness();
    return { isValid: r.score === 100, errors: r.missing, warnings: [] };
  }
}
