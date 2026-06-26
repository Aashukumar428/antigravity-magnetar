/**
 * Base Capability Contract
 * 
 * Every Business Capability must expose this exact interface.
 * Uniformity is more valuable than implementation.
 */
export class Capability {
  constructor(draft) {
    this.draft = draft || {};
  }

  initialize() {
    // Set default values if needed
  }

  validate() {
    // Return { isValid: boolean, errors: string[], warnings: string[] }
    return { isValid: true, errors: [], warnings: [] };
  }

  calculateReadiness() {
    // Return { score: 0-100, missing: string[] }
    return { score: 0, missing: [] };
  }

  suggest() {
    // Hook for Suggestion Engine
    return {};
  }

  events() {
    // Return relevant events triggered by this capability
    return [];
  }

  serialize() {
    // Extract only the fields belonging to this capability
    return {};
  }
}
