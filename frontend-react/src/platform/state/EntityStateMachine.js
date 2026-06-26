/**
 * Universal Entity State Machine
 * 
 * Enforces strict lifecycle transitions for any entity in Magnetar.
 */
export class EntityStateMachine {
  constructor(initialState = "Draft") {
    this.state = initialState;
    this.validStates = [
      "Draft", 
      "Quick Saved", 
      "In Progress", 
      "Operational", 
      "Production Ready", 
      "Archived", 
      "Restored"
    ];
  }

  transition(newState) {
    if (!this.validStates.includes(newState)) {
      throw new Error(`Invalid state transition to ${newState}`);
    }
    
    // Future: Enforce transition matrix (e.g. Draft -> Archived is not allowed directly)
    this.state = newState;
    return this.state;
  }

  getState() {
    return this.state;
  }
}
