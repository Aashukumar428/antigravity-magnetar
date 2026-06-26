import { Capability } from "./BaseCapability";

export class MediaCapability extends Capability {
  calculateReadiness() {
    return { score: 100, missing: [] };
  }
}
