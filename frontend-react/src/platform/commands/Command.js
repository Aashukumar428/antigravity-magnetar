/**
 * Base Command Interface
 * 
 * First step toward CQRS and Event Sourcing.
 * Commands mutate state and generate timeline events.
 */
export class Command {
  constructor(payload) {
    this.payload = payload;
  }

  execute(context) {
    throw new Error("Command must implement execute()");
  }

  undo(context) {
    throw new Error("Command must implement undo()");
  }
}
