/**
 * Event System V1
 * 
 * Skeleton contract for managing timeline events.
 */
export class EventSystem {
  constructor() {
    this.events = [];
  }

  log(eventName, payload, user = "System") {
    const event = {
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
      type: eventName,
      payload,
      user,
      timestamp: new Date().toISOString()
    };
    this.events.push(event);
    return event;
  }

  getHistory() {
    return this.events;
  }
}

// Standard Event Types
export const EVENT_TYPES = {
  ITEM_CREATED: "ItemCreated",
  ITEM_UPDATED: "ItemUpdated",
  CAPABILITY_ENABLED: "CapabilityEnabled",
  INVENTORY_ACTIVATED: "InventoryActivated",
  TAX_ADDED: "TaxAdded"
};
