/**
 * Logic-based Confidence Provider (V1)
 */
export class LogicConfidenceProvider {
  calculateConfidence(suggestions) {
    if (!suggestions || Object.keys(suggestions).length === 0) return { average: 0, breakdown: {} };

    const scores = {};
    let totalScore = 0;
    const keys = Object.keys(suggestions);

    keys.forEach(key => {
      const suggestionObj = suggestions[key];
      const matched = suggestionObj.matchedCount || 0;
      
      let score = 50;
      let reason = "Low Confidence";
      let color = "red";

      if (matched > 100) {
        score = 98;
        color = "green";
        reason = `Matched ${matched} Items`;
      } else if (matched > 50) {
        score = 85;
        color = "green";
        reason = `Matched ${matched} Items`;
      } else if (matched > 10) {
        score = 74;
        color = "yellow";
        reason = `Brand Match`; // Simplified reason logic
      } else {
        score = 28;
        color = "red";
        reason = "Low Confidence";
      }

      // Hardcode overrides for specific fields to simulate different confidences
      if (key === "gst") {
        score = 100;
        color = "green";
        reason = "Standard Tax Rule";
      }

      scores[key] = {
        score,
        color,
        reason,
        label: `${score}% ${reason}`
      };
      
      totalScore += score;
    });

    const averageConfidence = Math.round(totalScore / keys.length);

    return {
      average: averageConfidence,
      breakdown: scores
    };
  }
}
