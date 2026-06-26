import { Capability } from "./BaseCapability";

export class DocumentCapability extends Capability {
  calculateReadiness() {
    return { score: 100, missing: [] };
  }
}
