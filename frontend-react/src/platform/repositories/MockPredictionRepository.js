import { mockItems } from "../../data/mockItems";
import { mockCategories, mockBrands } from "../../data/predictionMocks";
import { SegmentAnalyzer } from "./SegmentAnalyzer";

export class MockPredictionRepository {
  constructor() {
    this.analyzer = new SegmentAnalyzer(mockItems);
  }

  async predict(input, context) {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const lowerInput = input?.toLowerCase().trim() || "";
    if (lowerInput.length < 2) return null;

    const analysis = this.analyzer.analyze(input);
    
    // Also build generic predictions for new item creation
    const predictions = {
      analysis, // Pass the full segment analysis to the UI
      categories: [],
      brands: [],
      uoms: [],
      hsns: [],
      gsts: [],
      suggestedSku: ""
    };

    // If we have matches, use them to build predictions
    if (analysis.hasMatches) {
      const allMatches = [...analysis.exactMatches, ...analysis.highMatches, ...analysis.mediumMatches];
      
      const agg = { brand: {}, category: {}, uom: {}, hsn: {}, gst: {} };
      allMatches.forEach(m => {
        const item = m.item;
        if (item.brand_name) agg.brand[item.brand_name] = (agg.brand[item.brand_name] || 0) + 1;
        if (item.category_name) agg.category[item.category_name] = (agg.category[item.category_name] || 0) + 1;
        if (item.unit_short_name) agg.uom[item.unit_short_name] = (agg.uom[item.unit_short_name] || 0) + 1;
        if (item.hsn_sac_code) agg.hsn[item.hsn_sac_code] = (agg.hsn[item.hsn_sac_code] || 0) + 1;
        if (item.gst_rate_override != null) agg.gst[`${item.gst_rate_override}%`] = (agg.gst[`${item.gst_rate_override}%`] || 0) + 1;
      });

      const formatAgg = (dict) => {
        return Object.keys(dict).map(k => {
          const count = dict[k];
          const ratio = count / allMatches.length;
          let conf = ratio >= 0.8 ? 0.98 : (ratio >= 0.5 ? 0.85 : 0.65);
          // if it came from an exact match, give it 100
          if (analysis.exactMatches.length > 0 && analysis.exactMatches[0].item.brand_name === k) conf = 1.0;
          return { value: k, confidence: conf };
        }).sort((a,b) => b.confidence - a.confidence);
      };

      predictions.brands = formatAgg(agg.brand);
      predictions.categories = formatAgg(agg.category);
      predictions.uoms = formatAgg(agg.uom);
      predictions.hsns = formatAgg(agg.hsn);
      predictions.gsts = formatAgg(agg.gst);

      if (predictions.brands.length > 0 && predictions.categories.length > 0) {
        const bPrefix = predictions.brands[0].value.substring(0,3).toUpperCase();
        const cPrefix = predictions.categories[0].value.substring(0,3).toUpperCase();
        let maxNum = 0;
        allMatches.forEach(m => {
          if (m.item.sku && m.item.sku.startsWith(`${cPrefix}-${bPrefix}`)) {
            const parts = m.item.sku.split('-');
            if (parts.length === 3) {
              const num = parseInt(parts[2], 10);
              if (!isNaN(num) && num > maxNum) maxNum = num;
            }
          }
        });
        predictions.suggestedSku = `${cPrefix}-${bPrefix}-${(maxNum + 1).toString().padStart(4, '0')}`;
      }
    } else {
      // Fallback: check our mock categories and brands
      const tokens = this.analyzer.segmentize(input);
      tokens.forEach(t => {
        const b = mockBrands.find(mb => mb.name.toLowerCase().includes(t));
        if (b) predictions.brands.push({ value: b.name, confidence: 0.95 });
        const c = mockCategories.find(mc => mc.name.toLowerCase().includes(t));
        if (c) predictions.categories.push({ value: c.name, confidence: 0.95 });
      });
    }

    return predictions;
  }
}

export const predictionRepository = new MockPredictionRepository();
