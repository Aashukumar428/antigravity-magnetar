/**
 * Capability Registry
 * 
 * A global registry where modules and plugins can inject capabilities dynamically.
 * Engines (like ItemDraftEngine) ask this registry for their capabilities, 
 * rather than hardcoding them.
 */
export class CapabilityRegistry {
  static capabilities = new Map();

  /**
   * Register a capability for a specific entity type.
   * @param {string} entityType (e.g. 'item', 'customer')
   * @param {string} capabilityName (e.g. 'identity', 'shopify')
   * @param {Class} CapabilityClass 
   */
  static register(entityType, capabilityName, CapabilityClass) {
    if (!this.capabilities.has(entityType)) {
      this.capabilities.set(entityType, new Map());
    }
    this.capabilities.get(entityType).set(capabilityName, CapabilityClass);
  }

  /**
   * Get all instantiated capabilities for an entity type, given a draft.
   */
  static getCapabilitiesFor(entityType, draft) {
    const instances = {};
    const entityCaps = this.capabilities.get(entityType);
    if (entityCaps) {
      for (const [name, CapClass] of entityCaps.entries()) {
        instances[name] = new CapClass(draft);
      }
    }
    return instances;
  }
}
