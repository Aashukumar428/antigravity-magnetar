// frontend-react/src/platform/repositories/MockPredictionRepository.js

import { mockItems } from "../../data/mockItems";
import { mockCategories, mockBrands } from "../../data/predictionMocks";
import { SegmentAnalyzer } from "./SegmentAnalyzer";

export class MockPredictionRepository {
  constructor() {
    this.analyzer = new SegmentAnalyzer(mockItems);
  }

  async predict(input, context = {}) {
    await new Promise((resolve) => setTimeout(resolve, 80));
    
    const trimmed = input?.trim() || '';
    if (trimmed.length < 2) return null;

    const result = this.analyzer.analyze(trimmed);
    
    if (!result.predictions) return null;

    // Enhance predictions with additional metadata
    const predictions = {
      ...result.predictions,
      analysis: {
        hasExactMatch: result.hasExactMatch,
        hasHighMatch: result.hasHighMatch,
        hasAnyMatch: result.hasAnyMatch,
        shouldCreateNew: result.shouldCreateNew,
        inputSegments: result.inputSegments,
        exactMatches: result.exactMatches.map(m => ({
          item: m.item,
          confidence: m.confidence
        })),
        highMatches: result.highMatches.map(m => ({
          item: m.item,
          confidence: m.confidence,
          matchDetails: m.matchDetails
        })),
        mediumMatches: result.mediumMatches.slice(0, 5).map(m => ({
          item: m.item,
          confidence: m.confidence
        }))
      }
    };

    return predictions;
  }

  /**
   * Add quantity to existing item in mockItems (for testing)
   */
  async addQuantityToItem(itemId, quantityToAdd) {
    const item = mockItems.find(i => i.item_id === itemId);
    if (item) {
      item.current_stock = (item.current_stock || 0) + quantityToAdd;
      item.available_stock = (item.available_stock || 0) + quantityToAdd;
      item.inventory_value = (item.inventory_value || 0) + (item.cost_price || 0) * quantityToAdd;
      return item;
    }
    return null;
  }
}

export const predictionRepository = new MockPredictionRepository();
