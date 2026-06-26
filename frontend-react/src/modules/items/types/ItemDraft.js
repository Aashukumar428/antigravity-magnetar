/**
 * ItemDraft Type Documentation
 * 
 * This defines the standard shape of an Item Draft.
 * It is conceptually divided into business domains.
 */

/*
export type ItemDraft = {
  // 1. Identity
  identity: {
    itemName: string;
    sku: string;
    description: string;
    brand: string;
    category: string;
    itemType: "GOODS" | "SERVICE";
    uom: string;
    barcode: string;
  };

  // 2. Pricing
  pricing: {
    sellingPrice: number;
    costPrice: number;
  };

  // 3. Inventory (Only applicable if trackInventory is true)
  inventory: {
    openingStock: number;
    reorderLevel: number;
  };

  // 4. Tax (Only applicable if addTax is true)
  tax: {
    hsnSac: string;
    gstRate: string; // e.g. "18%"
  };

  // 5. Capabilities (Toggles that enable/disable features)
  capabilities: {
    trackInventory: boolean;
    addTax: boolean;
    addPricing: boolean;
  };

  // 6. Media & Documents
  media: {
    images: File[];
    documents: File[];
  };

  // 7. Metadata (The universal OS data)
  meta: {
    id: string;
    createdAt: string;
    updatedAt: string;
    createdBy: string;
    updatedBy: string;
    version: number;
    saveMode: "QUICK" | "PROPER";
    completion: number; // 0-100
    confidence: number; // 0-100 (Suggestion engine confidence)
    source: "WEB" | "MOBILE" | "IMPORT" | "API";
    state: "Draft" | "QuickSaved" | "ReadyForCompletion" | "Complete" | "Archived";
  };
};
*/
