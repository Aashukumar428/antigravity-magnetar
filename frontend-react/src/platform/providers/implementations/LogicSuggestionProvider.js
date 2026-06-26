import { mockItems } from "../../../data/mockItems";

/**
 * Logic-based Suggestion Provider (V2)
 * Connects directly to the Mock Database to generate real-time intelligent predictions.
 */
export class LogicSuggestionProvider {
  suggest(draft) {
    const itemName = draft.itemName;
    if (!itemName || itemName.length < 3) return {};
    
    // Tokenize the input (e.g. "Nivia Football" -> ["nivia", "football"])
    const tokens = itemName.toLowerCase()
      .replace(/[^a-z0-9\s]/g, '')
      .split(/\s+/)
      .filter(t => t.length > 2);
      
    if (tokens.length === 0) return {};

    // Find all matching items in the mock database
    const matches = [];
    for (const item of mockItems) {
      let score = 0;
      const targetName = (item.item_name || "").toLowerCase();
      
      for (const token of tokens) {
        if (targetName.includes(token)) {
          score++;
        }
      }
      
      if (score > 0) {
        matches.push({ item, score });
      }
    }

    if (matches.length === 0) return {};

    // Sort by score descending
    matches.sort((a, b) => b.score - a.score);
    
    // Take top matches to analyze trends (up to 15 items)
    const topMatches = matches.slice(0, 15);
    
    // Aggregation maps
    const tally = {
      category: {},
      brand: {},
      uom: {},
      skuPrefix: {}
    };

    // Helper to extract SKU series prefix (e.g. "SPT-NIV-187" -> "SPT-NIV")
    const getSkuPrefix = (sku) => {
      if (!sku) return null;
      const parts = sku.split('-');
      if (parts.length >= 3) {
        return parts.slice(0, -1).join('-');
      }
      return null;
    };

    for (const { item } of topMatches) {
      if (item.category_name && item.category_name !== "-") {
        tally.category[item.category_name] = (tally.category[item.category_name] || 0) + 1;
      }
      if (item.brand_name && item.brand_name !== "-") {
        tally.brand[item.brand_name] = (tally.brand[item.brand_name] || 0) + 1;
      }
      if (item.unit_short_name && item.unit_short_name !== "-") {
        tally.uom[item.unit_short_name] = (tally.uom[item.unit_short_name] || 0) + 1;
      }
      const prefix = getSkuPrefix(item.sku);
      if (prefix) {
        tally.skuPrefix[prefix] = (tally.skuPrefix[prefix] || 0) + 1;
      }
    }

    // Helper to find the max tallied item
    const getWinner = (map) => {
      let winner = null;
      let maxCount = 0;
      for (const [val, count] of Object.entries(map)) {
        if (count > maxCount) {
          maxCount = count;
          winner = { value: val, matchedCount: count };
        }
      }
      return winner;
    };

    const suggestions = {};
    const cat = getWinner(tally.category);
    if (cat) suggestions.category = cat;
    
    const brand = getWinner(tally.brand);
    if (brand) suggestions.brand = brand;
    
    const uom = getWinner(tally.uom);
    if (uom) suggestions.uom = uom;
    
    const sku = getWinner(tally.skuPrefix);
    if (sku) suggestions.skuPrefix = sku;

    return suggestions;
  }
}
