/**
 * View Model for Items
 * 
 * Translates the Business RenderModel into pure UI state.
 */
import { EncouragementProvider } from "../../../platform/providers/implementations/EncouragementProvider";

export class ItemViewModel {
  static create(renderModel) {
    const s = renderModel.suggestions?.data || {};
    const c = renderModel.suggestions?.confidence?.breakdown || {};

    const buildFieldState = (fieldName) => {
      const suggestion = s[fieldName];
      const confidence = c[fieldName];
      
      let chip = null;
      let shouldPulse = false;

      if (suggestion && confidence) {
        if (confidence.score >= 95) {
          shouldPulse = true;
          // Silent automation: no chip if > 95%
          chip = null;
        } else {
          let icon = "🔴";
          if (confidence.color === "green") icon = "🟢";
          if (confidence.color === "yellow") icon = "🟡";

          chip = {
            label: `${icon} ${confidence.score}% ${confidence.reason}`,
            color: confidence.color
          };
        }
      }

      return {
        suggestionValue: suggestion ? suggestion.value : null,
        chip,
        shouldPulse
      };
    };

    // Calculate Semantic Status
    let semanticStatus = "🔴 Draft";
    let statusMessage = "Cannot invoice yet";
    let businessValue = "★☆☆☆☆ Basic Identity Only";
    let statusColor = "#ef4444"; // red
    let nextMilestone = "Operational";
    let estimatedEffort = "3 minutes";

    if (renderModel.readiness.score >= 100) {
      semanticStatus = "🟢 Ready to Sell";
      statusMessage = "All operations unlocked";
      businessValue = "★★★★★ Inventory, Sales, Tax & Analytics Ready";
      statusColor = "#10b981"; // green
      nextMilestone = null;
      estimatedEffort = null;
    } else if (renderModel.readiness.score >= 50) {
      semanticStatus = "🟡 Operational";
      statusMessage = `${renderModel.readiness.missing.length} improvements recommended`;
      businessValue = "★★★☆☆ Core operations unlocked";
      statusColor = "#f59e0b"; // yellow
      nextMilestone = "Production Ready";
      estimatedEffort = "1 minute";
    }

    // Map missing fields to educational recommendations
    const educationMap = {
      "Selling Price": "Unlocks the ability to add this item to Sales Orders.",
      "Cost Price": "Required to calculate profit margins and COGS.",
      "SKU": "Essential for barcode scanning and warehouse tracking.",
      "UOM": "Required to quantify inventory levels accurately.",
      "Category": "Improves search filtering and sales analytics reporting.",
      "Brand": "Improves search filtering and sales analytics reporting.",
      "Barcode": "Speeds up POS checkout drastically.",
      "Inventory Type": "Determines if the system should track stock counts.",
      "Tax Rate": "Required before tax invoices can be generated.",
      "HSN Code": "Mandatory for compliance and filing returns."
    };

    const recommendations = renderModel.readiness.missing.map(field => {
      return {
        field,
        message: educationMap[field] || `Recommended to complete the ${field} configuration.`
      };
    });

    return {
      headerTitle: renderModel.draft.itemName || "Untitled Item",
      headerSubtitle: renderModel.draft.sku || "No SKU assigned",
      footerMessage: EncouragementProvider.getMessage(renderModel.readiness.score >= 100 ? 'completion' : 'warning'),
      
      health: {
        scorePercentage: renderModel.readiness.score,
        semanticStatus,
        statusMessage,
        businessValue,
        statusColor,
        isComplete: renderModel.readiness.score >= 100,
        recommendations,
        breakdown: renderModel.readiness.breakdown,
        nextMilestone,
        estimatedEffort
      },

      actions: {
        saveButtonText: this._getSaveButtonText(renderModel.meta.saveIntent),
        canQuickSave: renderModel.meta.saveIntent !== "PROPER"
      },

      fields: {
        category: buildFieldState("category"),
        brand: buildFieldState("brand"),
        uom: buildFieldState("uom"),
        gst: buildFieldState("gst"),
        skuPrefix: buildFieldState("skuPrefix")
      }
    };
  }

  static _getSaveButtonText(intent) {
    switch(intent) {
      case "PROPER": return "Build Production Item";
      case "QUICK": return "Build Operational Item";
      case "DRAFT": return "Build Quick Item";
      default: return "Build Item";
    }
  }
}
