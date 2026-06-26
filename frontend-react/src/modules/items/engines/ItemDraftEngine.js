import { CapabilityRegistry } from "../../../platform/registry/CapabilityRegistry";
import { BusinessPipeline } from "../../../platform/pipeline/BusinessPipeline";
import { LogicSuggestionProvider } from "../../../platform/providers/implementations/LogicSuggestionProvider";
import { LogicConfidenceProvider } from "../../../platform/providers/implementations/LogicConfidenceProvider";
import { EventSystem } from "../../../platform/pipeline/EventSystem";

// Import all specific Item Capabilities for registration
import { IdentityCapability } from "../capabilities/IdentityCapability";
import { PricingCapability } from "../capabilities/PricingCapability";
import { InventoryCapability } from "../capabilities/InventoryCapability";
import { TaxCapability } from "../capabilities/TaxCapability";
import { MediaCapability } from "../capabilities/MediaCapability";
import { DocumentCapability } from "../capabilities/DocumentCapability";

// Simulated Bootstrapping (In future, this happens at App startup)
CapabilityRegistry.register("item", "identity", IdentityCapability);
CapabilityRegistry.register("item", "pricing", PricingCapability);
CapabilityRegistry.register("item", "inventory", InventoryCapability);
CapabilityRegistry.register("item", "tax", TaxCapability);
CapabilityRegistry.register("item", "media", MediaCapability);
CapabilityRegistry.register("item", "document", DocumentCapability);

/**
 * Item Draft Engine (Coordinator)
 * 
 * This engine delegates execution entirely to the Business Pipeline
 * and retrieves capabilities dynamically from the Registry.
 */
export class ItemDraftEngine {
  constructor(draft) {
    this.draft = draft || {};
    
    // Dynamically fetch instantiated capabilities
    this.capabilities = CapabilityRegistry.getCapabilitiesFor("item", this.draft);

    // Platform Providers
    this.providers = {
      suggestion: new LogicSuggestionProvider(),
      confidence: new LogicConfidenceProvider(),
      events: new EventSystem()
    };

    this.initializeCapabilities();
  }

  initializeCapabilities() {
    Object.values(this.capabilities).forEach(cap => cap.initialize());
  }

  /**
   * Executes the Business Pipeline and returns the Render Model.
   * This is the only method the UI should call.
   */
  getRenderModel() {
    const pipeline = new BusinessPipeline(this.draft, this.capabilities, this.providers);
    return pipeline.execute();
  }
}
