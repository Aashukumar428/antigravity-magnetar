import { mockCategories, mockBrands, mockSKUPatterns, mockSuppliers, mockWarehouses, mockCustomers } from "../../data/predictionMocks";

export class MockEntityRepository {
  /**
   * Universal Entity Prediction Pipeline Simulator
   * Takes user intent and returns a full JSON payload of composed entity predictions.
   */
  async predictFromIntent(intent) {
    // Simulate real pipeline latency (fast)
    await new Promise((resolve) => setTimeout(resolve, 100));

    const lower = intent.toLowerCase().trim();
    if (!lower) return null;

    const predictions = [];
    
    // Brand detection based on ChatGPT specs
    if (lower.includes('dell')) {
      predictions.push({ field: 'brand', value: 'Dell', confidence: 1.0, source: 'keyword_match' });
      predictions.push({ field: 'category', value: 'Electronics', confidence: 0.98, source: 'brand_pattern' });
      predictions.push({ field: 'uom', value: 'Nos', confidence: 0.94, source: 'historical' });
      predictions.push({ field: 'gst', value: '18%', confidence: 0.99, source: 'hsn_rule' });
      predictions.push({ field: 'hsn', value: '847130', confidence: 0.97, source: 'category_graph' });
    } else if (lower.includes('apple') || lower.includes('macbook')) {
      predictions.push({ field: 'brand', value: 'Apple', confidence: 1.0, source: 'keyword_match' });
      predictions.push({ field: 'category', value: 'Electronics', confidence: 0.98, source: 'brand_pattern' });
      predictions.push({ field: 'uom', value: 'Nos', confidence: 0.94, source: 'historical' });
      predictions.push({ field: 'gst', value: '18%', confidence: 0.99, source: 'hsn_rule' });
      predictions.push({ field: 'hsn', value: '847130', confidence: 0.97, source: 'category_graph' });
    } else if (lower.includes('hp')) {
      predictions.push({ field: 'brand', value: 'HP', confidence: 1.0, source: 'keyword_match' });
      predictions.push({ field: 'category', value: 'Electronics', confidence: 0.98, source: 'brand_pattern' });
      predictions.push({ field: 'uom', value: 'Nos', confidence: 0.94, source: 'historical' });
      predictions.push({ field: 'gst', value: '18%', confidence: 0.99, source: 'hsn_rule' });
      predictions.push({ field: 'hsn', value: '847130', confidence: 0.97, source: 'category_graph' });
    }
    
    return predictions.length > 0 ? predictions : null;
  }
}

export const entityRepository = new MockEntityRepository();
