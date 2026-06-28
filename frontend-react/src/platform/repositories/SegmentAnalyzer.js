// frontend-react/src/platform/repositories/SegmentAnalyzer.js

export class SegmentAnalyzer {
  constructor(items) {
    this.items = items;
    
    // Build frequency maps for intelligent predictions
    this.segmentCategoryMap = {}; // segment -> { category -> count }
    this.segmentBrandMap = {};    // segment -> { brand -> count }
    this.categoryBrandMap = {};  // category -> { brand -> count }
    this.brandCategoryMap = {};  // brand -> { category -> count }
    
    this._buildFrequencyMaps();
  }

  _buildFrequencyMaps() {
    const allSegments = new Set();
    
    // First pass: Extract all segments from item names
    this.items.forEach(item => {
      if (!item.item_name) return;
      const segments = this._tokenize(item.item_name);
      segments.forEach(seg => allSegments.add(seg));
    });
    
    // Second pass: Build segment -> category/brand frequency maps
    this.items.forEach(item => {
      if (!item.item_name) return;
      const segments = this._tokenize(item.item_name);
      const category = item.category_name || '';
      const brand = (item.brand_name && item.brand_name !== '-') ? item.brand_name : '';
      
      segments.forEach(seg => {
        // Segment -> Category frequency
        if (!this.segmentCategoryMap[seg]) this.segmentCategoryMap[seg] = {};
        if (category) {
          this.segmentCategoryMap[seg][category] = (this.segmentCategoryMap[seg][category] || 0) + 1;
        }
        
        // Segment -> Brand frequency
        if (!this.segmentBrandMap[seg]) this.segmentBrandMap[seg] = {};
        if (brand) {
          this.segmentBrandMap[seg][brand] = (this.segmentBrandMap[seg][brand] || 0) + 1;
        }
      });
      
      // Category -> Brand frequency (for when category is known)
      if (category && brand) {
        if (!this.categoryBrandMap[category]) this.categoryBrandMap[category] = {};
        this.categoryBrandMap[category][brand] = (this.categoryBrandMap[category][brand] || 0) + 1;
      }
      
      // Brand -> Category frequency (for when brand is known)
      if (brand && category) {
        if (!this.brandCategoryMap[brand]) this.brandCategoryMap[brand] = {};
        this.brandCategoryMap[brand][category] = (this.brandCategoryMap[brand][category] || 0) + 1;
      }
    });
  }

  /**
   * Tokenize input into segments (words)
   * Splits by: space, underscore, hyphen, dot, comma, parentheses
   * Filters out tiny words (< 2 chars) and common stop words
   */
  _tokenize(text) {
    if (!text) return [];
    return text
      .toLowerCase()
      .split(/[\s_\-.,()\/\\]+/)
      .map(s => s.trim())
      .filter(s => s.length > 0 && !this._isStopWord(s));
  }

  _isStopWord(word) {
    const stops = new Set([
      'the', 'a', 'an', 'is', 'in', 'on', 'at', 'to', 'for', 'of', 'and',
      'or', 'with', 'by', 'from', 'per', 'pack', 'set', 'box', 'pcs', 'nos',
      'size', 'type', 'new', 'old', 'basic', 'pro', 'max', 'mini', 'lite',
      'plus', 'ultra', 'premium', 'standard', 'edition', 'version'
    ]);
    return stops.has(word);
  }

  _scoreCategoryForSegments(segments, category, input) {
    let bestScore = 0;
    
    segments.forEach((seg, index) => {
      const catCount = this.segmentCategoryMap[seg]?.[category] || 0;
      if (catCount > 0) {
        let weight = index === 0 ? 1.5 : 1.0;
        let score = Math.min(catCount * 15 * weight, 90);
        if (score > bestScore) bestScore = score;
      }
    });
    
    // Direct text match bonus against full input
    if (input) {
      const catLower = category.toLowerCase();
      const inputLower = input.toLowerCase();
      if (inputLower === catLower || new RegExp(`\\b${catLower}\\b`, 'i').test(inputLower)) {
         bestScore = Math.max(bestScore, 95); // Exact word match in name
      } else if (inputLower.includes(catLower)) {
         bestScore = Math.max(bestScore, 80); // Substring match
      }
    }
    
    return bestScore / 100;
  }

  _scoreBrandForSegments(segments, brand, input) {
    let bestScore = 0;
    
    segments.forEach(seg => {
      const brandCount = this.segmentBrandMap[seg]?.[brand] || 0;
      if (brandCount > 0) {
        let score = Math.min(brandCount * 15, 90);
        if (score > bestScore) bestScore = score;
      }
    });
    
    if (input) {
      const brandLower = brand.toLowerCase();
      const inputLower = input.toLowerCase();
      if (inputLower === brandLower || new RegExp(`\\b${brandLower}\\b`, 'i').test(inputLower)) {
         bestScore = Math.max(bestScore, 95);
      } else if (inputLower.includes(brandLower)) {
         bestScore = Math.max(bestScore, 80);
      }
    }
    
    return bestScore / 100;
  }

  _getTopCategories(segments, input, topN = 6) {
    const allCategories = new Set();
    
    // Collect all categories that any segment points to
    segments.forEach(seg => {
      const cats = this.segmentCategoryMap[seg] || {};
      Object.keys(cats).forEach(cat => allCategories.add(cat));
    });
    
    // Score each category
    const scored = Array.from(allCategories).map(category => ({
      value: category,
      confidence: this._scoreCategoryForSegments(segments, category, input),
      segmentMatches: segments.filter(seg => (this.segmentCategoryMap[seg]?.[category] || 0) > 0)
    }));
    
    // Sort by confidence descending
    scored.sort((a, b) => b.confidence - a.confidence);
    
    return scored.slice(0, topN).filter(s => s.confidence > 0.1); // Filter low-confidence
  }

  _getTopBrands(segments, input, topN = 6) {
    const allBrands = new Set();
    
    segments.forEach(seg => {
      const brands = this.segmentBrandMap[seg] || {};
      Object.keys(brands).forEach(brand => allBrands.add(brand));
    });
    
    const scored = Array.from(allBrands).map(brand => ({
      value: brand,
      confidence: this._scoreBrandForSegments(segments, brand, input),
      segmentMatches: segments.filter(seg => (this.segmentBrandMap[seg]?.[brand] || 0) > 0)
    }));
    
    scored.sort((a, b) => b.confidence - a.confidence);
    return scored.slice(0, topN).filter(s => s.confidence > 0.1);
  }

  /**
   * Main analysis function
   * Returns: { exactMatches, highMatches, predictions, analysis }
   */
  analyze(input) {
    const segments = this._tokenize(input);
    if (segments.length === 0) {
      return {
        exactMatches: [],
        highMatches: [],
        mediumMatches: [],
        lowMatches: [],
        hasExactMatch: false,
        hasHighMatch: false,
        shouldCreateNew: true,
        predictions: null
      };
    }

    // Find matching items with detailed scoring
    const matches = this.items.map(item => {
      const itemName = (item.item_name || '').toLowerCase();
      const itemSegments = this._tokenize(item.item_name);
      const brandName = (item.brand_name || '').toLowerCase();
      
      let score = 0;
      let matchDetails = [];
      
      const exactName = itemName === input.toLowerCase().trim();
      const isPrefix = itemName.startsWith(input.toLowerCase().trim());
      
      // 1. EXACT OR PREFIX MATCH
      if (exactName) {
        score = 100;
        matchDetails.push({ type: 'exact_name', weight: 100 });
      } else if (isPrefix) {
        score = 95;
        matchDetails.push({ type: 'name_prefix', weight: 95 });
      } else {
        // 2. SEGMENT MATCHING
        let matchedCount = 0;
        let brandMatched = false;
        
        segments.forEach(seg => {
          // Escape special regex characters in segment just in case
          const safeSeg = seg.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const wordRegex = new RegExp(`\\b${safeSeg}`, 'i');
          
          if (wordRegex.test(itemName) || (brandName && wordRegex.test(brandName))) {
            matchedCount++;
            if (brandName && wordRegex.test(brandName)) {
              brandMatched = true;
            }
          } else if (itemName.includes(seg)) {
            // Substring match (e.g. middle of a word) - worth half
            matchedCount += 0.5;
          }
        });
        
        const matchRatio = segments.length > 0 ? (matchedCount / segments.length) : 0;
        
        if (matchRatio === 1) {
          // All segments matched as words/prefixes
          score = 85 + (brandMatched ? 5 : 0);
          matchDetails.push({ type: 'all_segments', weight: score });
        } else if (matchRatio >= 0.5) {
          // Partial match - cap strictly below 70 so it never hits HighMatch
          score = 40 + (matchRatio * 29); // Max 69
          matchDetails.push({ type: 'partial_segments', weight: score });
        } else if (matchRatio > 0) {
          // Weak match
          score = matchRatio * 40;
          matchDetails.push({ type: 'weak_segments', weight: score });
        }
      }
      
      // 3. SKU MATCH (Overrides if strong)
      const sku = (item.sku || '').toLowerCase();
      const inputNoSpaces = input.toLowerCase().replace(/\s/g, '');
      if (sku && inputNoSpaces.length >= 3 && sku.includes(inputNoSpaces)) {
        if (score < 90) {
          score = 90;
          matchDetails.push({ type: 'sku_match', weight: 90 });
        }
      }
      
      // Cap at 100
      score = Math.min(Math.round(score), 100);
      
      return {
        item,
        score,
        confidence: score / 100,
        matchDetails
      };
    }).filter(m => m.confidence > 0);
    
    // Sort by confidence
    matches.sort((a, b) => b.confidence - a.confidence);
    
    // Categorize matches
    const exactMatches = matches.filter(m => m.confidence >= 1.0);
    const highMatches = matches.filter(m => m.confidence >= 0.7 && m.confidence < 1.0);
    const mediumMatches = matches.filter(m => m.confidence >= 0.4 && m.confidence < 0.7);
    const lowMatches = matches.filter(m => m.confidence < 0.4);
    
    // Build predictions (for new item creation)
    const predictions = this._buildPredictions(segments, exactMatches, highMatches, input);
    
    return {
      exactMatches,
      highMatches,
      mediumMatches,
      lowMatches,
      hasExactMatch: exactMatches.length > 0,
      hasHighMatch: highMatches.length > 0,
      hasAnyMatch: matches.length > 0,
      shouldCreateNew: exactMatches.length === 0 && highMatches.length === 0,
      inputSegments: segments,
      predictions
    };
  }

  _buildPredictions(segments, exactMatches, highMatches, input) {
    // If we have exact/high matches, base predictions on them
    if (exactMatches.length > 0 || highMatches.length > 0) {
      const relevantItems = [...exactMatches, ...highMatches].slice(0, 10);
      
      // Get categories and brands from these items
      const categories = this._getTopCategories(segments, input, 8);
      const brands = this._getTopBrands(segments, input, 8);
      
      // Get UOM, HSN, GST from matched items
      const uomAgg = {};
      const hsnAgg = {};
      const gstAgg = {};
      
      relevantItems.forEach(m => {
        const item = m.item;
        if (item.unit_short_name) {
          uomAgg[item.unit_short_name] = (uomAgg[item.unit_short_name] || 0) + 1;
        }
        if (item.hsn_sac_code) {
          hsnAgg[item.hsn_sac_code] = (hsnAgg[item.hsn_sac_code] || 0) + 1;
        }
        if (item.gst_rate_override != null) {
          const gstKey = `${item.gst_rate_override}%`;
          gstAgg[gstKey] = (gstAgg[gstKey] || 0) + 1;
        }
      });
      
      // Format UOM predictions
      const uoms = Object.entries(uomAgg)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([value, count]) => ({
          value,
          confidence: Math.min(count / relevantItems.length * 1.2, 1)
        }));
      
      // Format HSN predictions
      const hsns = Object.entries(hsnAgg)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([value, count]) => ({
          value,
          confidence: Math.min(count / relevantItems.length * 1.1, 1)
        }));
      
      // Format GST predictions
      const gsts = Object.entries(gstAgg)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([value, count]) => ({
          value,
          confidence: Math.min(count / relevantItems.length * 1.1, 1)
        }));
      
      // Generate SKU suggestion
      let suggestedSku = '';
      if (categories.length > 0 && brands.length > 0) {
        suggestedSku = this._generateSku(categories[0].value, brands[0].value, relevantItems);
      }
      
      return { categories, brands, uoms, hsns, gsts, suggestedSku };
    }
    
    // No matches - use pure segment analysis
    let categories = this._getTopCategories(segments, input, 8);
    let brands = this._getTopBrands(segments, input, 8);
    
    // Generate intelligent new suggestions always
    if (segments.length > 0) {
      const addSuggestion = (list, text, conf) => {
        if (!text) return;
        const val = text.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
        if (!list.some(c => c.value.toLowerCase() === val.toLowerCase())) {
          list.push({ value: val, confidence: conf, isNewSuggestion: true });
        }
      };

      // Analyze typing pattern
      let isBrandFirst = false;
      let isCategoryFirst = false;
      
      const topCat = categories.length > 0 && categories[0].confidence > 0.5 ? categories[0].value.toLowerCase() : null;
      const topBrand = brands.length > 0 && brands[0].confidence > 0.5 ? brands[0].value.toLowerCase() : null;
      
      const firstSeg = segments[0].toLowerCase();
      
      if (topBrand && (topBrand === firstSeg || topBrand.includes(firstSeg))) {
        isBrandFirst = true;
      } else if (topCat && (topCat === firstSeg || topCat.includes(firstSeg))) {
        isCategoryFirst = true;
      } else if (segments.length > 1) {
        const secondSeg = segments[1].toLowerCase();
        if (topCat && (topCat === secondSeg || topCat.includes(secondSeg))) {
          isBrandFirst = true; // Category is 2nd, meaning 1st is highly likely Brand
        } else if (topBrand && (topBrand === secondSeg || topBrand.includes(secondSeg))) {
          isCategoryFirst = true; // Brand is 2nd, meaning 1st is highly likely Category
        }
      }

      if (isCategoryFirst) {
        // Noobie pattern: [Category] ... [Brand]
        if (segments.length > 1) {
          addSuggestion(categories, segments.slice(0, 2).join(' '), 0.75);
          if (segments.length > 2) {
            addSuggestion(categories, segments.slice(0, 3).join(' '), 0.65);
            addSuggestion(categories, segments.slice(1, 3).join(' '), 0.55);
          }
          addSuggestion(categories, segments[1], 0.45);
          
          addSuggestion(brands, segments[segments.length - 1], 0.85);
          if (segments.length > 2) {
            addSuggestion(brands, segments.slice(-2).join(' '), 0.70);
            addSuggestion(brands, segments[segments.length - 2], 0.50);
          }
        }
      } else if (isBrandFirst) {
        // Systematic pattern: [Brand] [Category] ...
        if (segments.length > 1) {
          addSuggestion(categories, segments.slice(1, 3).join(' '), 0.85);
          if (segments.length > 2) {
            addSuggestion(categories, segments.slice(1, 4).join(' '), 0.70);
            addSuggestion(categories, segments.slice(2, 4).join(' '), 0.55);
            if (segments.length > 3) addSuggestion(categories, segments[2], 0.45);
          }
          
          addSuggestion(brands, segments[0], 0.85);
          addSuggestion(brands, segments.slice(0, 2).join(' '), 0.70);
          addSuggestion(brands, segments[1], 0.50);
        }
      } else {
        // Unknown pattern. Safe bets.
        addSuggestion(brands, segments[0], 0.85);
        if (segments.length > 1) {
          addSuggestion(brands, segments[segments.length - 1], 0.65);
          addSuggestion(brands, segments.slice(0, 2).join(' '), 0.55);
          addSuggestion(brands, segments.slice(-2).join(' '), 0.45);
        }
        
        if (segments.length > 1) {
          addSuggestion(categories, segments.slice(1, 3).join(' '), 0.80);
          addSuggestion(categories, segments.slice(-2).join(' '), 0.75);
          addSuggestion(categories, segments[1], 0.50);
        }
        addSuggestion(categories, segments[0], 0.70);
        if (segments.length > 2) {
          addSuggestion(categories, segments[segments.length - 1], 0.40);
        }
      }
    }
    
    return {
      categories,
      brands,
      uoms: [],
      hsns: [],
      gsts: [],
      suggestedSku: ''
    };
  }

  /**
   * Generate next SKU in sequence for given category + brand
   */
  _generateSku(category, brand, matchedItems) {
    // Get prefix from category (first 3 chars)
    const catPrefix = category.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, '');
    
    // Get prefix from brand (first 3 chars)
    const brandPrefix = brand.substring(0, 3).toUpperCase().replace(/[^A-Z]/g, '');
    
    const prefix = `${catPrefix}-${brandPrefix}`;
    
    // Find max number in existing SKUs with this prefix
    let maxNum = 0;
    this.items.forEach(item => {
      if (item.sku && item.sku.startsWith(prefix)) {
        const parts = item.sku.split('-');
        if (parts.length >= 3) {
          const num = parseInt(parts[2], 10);
          if (!isNaN(num) && num > maxNum) {
            maxNum = num;
          }
        }
      }
    });
    
    return `${prefix}-${(maxNum + 1).toString().padStart(4, '0')}`;
  }
}
