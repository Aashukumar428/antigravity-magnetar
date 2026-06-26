/**
 * Business Pipeline
 * 
 * The central execution flow for any entity draft in Magnetar.
 * Executes a sequence of stages and returns a Render Model.
 */
export class BusinessPipeline {
  constructor(draft, capabilities, providers) {
    this.draft = draft;
    this.capabilities = Object.values(capabilities); // Array of instantiated capabilities
    this.providers = providers; // { suggestion, confidence, events }
  }

  execute() {
    const ctx = {
      draft: this.draft,
      capabilitiesState: {},
      validation: { isValid: true, errors: [], warnings: [] },
      readiness: { score: 0, level: "Draft", missing: [], breakdown: {} },
      suggestions: {},
      confidence: { average: 0, breakdown: {} },
      saveIntent: "QUICK"
    };

    this._runValidationStage(ctx);
    this._runSuggestionStage(ctx);
    this._runConfidenceStage(ctx);
    this._runCapabilityStage(ctx);
    this._runReadinessStage(ctx);
    this._runSaveIntentStage(ctx);
    this._runEventsStage(ctx);

    return this._buildRenderModel(ctx);
  }

  _runValidationStage(ctx) {
    this.capabilities.forEach(cap => {
      const v = cap.validate();
      if (!v.isValid) ctx.validation.isValid = false;
      ctx.validation.errors = [...ctx.validation.errors, ...(v.errors || [])];
      ctx.validation.warnings = [...ctx.validation.warnings, ...(v.warnings || [])];
    });
  }

  _runSuggestionStage(ctx) {
    if (this.providers.suggestion) {
      ctx.suggestions = this.providers.suggestion.suggest(this.draft);
    }
  }

  _runConfidenceStage(ctx) {
    if (this.providers.confidence) {
      ctx.confidence = this.providers.confidence.calculateConfidence(ctx.suggestions);
    }
  }

  _runCapabilityStage(ctx) {
    // Determine the state of each capability (e.g. Ready vs Pending)
    this.capabilities.forEach(cap => {
      const capName = cap.constructor.name;
      const r = cap.calculateReadiness();
      ctx.capabilitiesState[capName] = r.score === 100 ? "Ready" : "Pending";
    });
  }

  _runReadinessStage(ctx) {
    let totalScore = 0;
    this.capabilities.forEach(cap => {
      const r = cap.calculateReadiness();
      totalScore += r.score;
      ctx.readiness.missing = [...ctx.readiness.missing, ...(r.missing || [])];
      ctx.readiness.breakdown[cap.constructor.name] = r.score;
    });

    const averageScore = this.capabilities.length > 0 ? Math.round(totalScore / this.capabilities.length) : 0;
    ctx.readiness.score = averageScore;

    if (averageScore >= 100) ctx.readiness.level = "Enterprise Ready";
    else if (averageScore >= 80) ctx.readiness.level = "Production Ready";
    else if (averageScore >= 50) ctx.readiness.level = "Operational";
    else if (averageScore > 0) ctx.readiness.level = "Quick";
    else ctx.readiness.level = "Draft";
  }

  _runSaveIntentStage(ctx) {
    const score = ctx.readiness.score;
    if (score >= 100) ctx.saveIntent = "PROPER";
    else if (score >= 50) ctx.saveIntent = "DRAFT";
    else if (score > 0) ctx.saveIntent = "QUICK";
    else ctx.saveIntent = "AUTO";
  }

  _runEventsStage(ctx) {
    // Future: Analyze draft diffs and trigger providers.events.log()
  }

  _buildRenderModel(ctx) {
    // The ultimate object handed to the UI.
    return {
      draft: ctx.draft,
      readiness: ctx.readiness,
      validation: ctx.validation,
      suggestions: {
        data: ctx.suggestions,
        confidence: ctx.confidence
      },
      meta: {
        saveIntent: ctx.saveIntent,
        capabilities: ctx.capabilitiesState
      }
    };
  }
}
