import { Command } from "../../platform/commands/Command";

export class CreateItemCommand extends Command {
  execute(context) {
    // API Call goes here
    const result = { id: "ITEM-001", ...this.payload };
    
    // Generate event
    if (context.eventSystem) {
      context.eventSystem.log("ItemCreated", result);
    }
    
    return result;
  }

  undo(context) {
    // Delete API call goes here
  }
}

export class ArchiveItemCommand extends Command {
  execute(context) {
    const result = { ...this.payload, status: "Archived" };
    
    if (context.eventSystem) {
      context.eventSystem.log("ItemArchived", result);
    }
    
    return result;
  }
  
  undo(context) {
    // Restore logic
  }
}
