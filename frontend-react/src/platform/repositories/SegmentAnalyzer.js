export class SegmentAnalyzer {
  constructor(items) {
    this.items = items;
  }
  
  analyze(input) {
    const segments = this.segmentize(input);
    if (segments.length === 0) {
      return { exactMatches: [], highMatches: [], mediumMatches: [], lowMatches: [], hasMatches: false, shouldCreateNew: true };
    }
    const matches = this.findMatches(segments);
    return this.rankMatches(matches);
  }
  
  segmentize(input) {
    return input.toLowerCase()
      .split(/[\s,_\-]+/)
      .filter(s => s.length > 2); // Ignore tiny words like "a", "of"
  }
  
  findMatches(segments) {
    return this.items.map(item => {
      let score = 0;
      let reasons = [];
      
      for (const seg of segments) {
        if (item.item_name?.toLowerCase().includes(seg)) {
          score += 30;
          reasons.push({seg, field: 'name', weight: 30});
        }
        if (item.brand_name?.toLowerCase().includes(seg)) {
          score += 40;
          reasons.push({seg, field: 'brand', weight: 40});
        }
        if (item.category_name?.toLowerCase().includes(seg)) {
          score += 25;
          reasons.push({seg, field: 'category', weight: 25});
        }
        if (item.sku?.toLowerCase().includes(seg)) {
          score += 35;
          reasons.push({seg, field: 'sku', weight: 35});
        }
      }
      
      return {
        item,
        score,
        confidence: Math.min(100, score),
        reasons
      };
    }).filter(m => m.confidence > 0)
      .sort((a, b) => b.confidence - a.confidence);
  }
  
  rankMatches(matches) {
    const exact = matches.filter(m => m.confidence === 100);
    const high = matches.filter(m => m.confidence >= 70 && m.confidence < 100);
    const medium = matches.filter(m => m.confidence >= 40 && m.confidence < 70);
    const low = matches.filter(m => m.confidence < 40);
    
    return {
      exactMatches: exact,
      highMatches: high,
      mediumMatches: medium,
      lowMatches: low,
      hasMatches: matches.length > 0,
      shouldCreateNew: exact.length === 0 && high.length === 0
    };
  }
}
