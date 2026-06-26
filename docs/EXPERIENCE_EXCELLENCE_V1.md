# Experience Excellence (V1)

Polish is not blur, shadows, and bounce animations. 
Excellence is when everything feels **inevitable**. 
If a user ever thinks "Why did that happen?" or "What do I do now?", we have failed the excellence test.

## 1. Animation Philosophy
Movement creates cognitive load. We only animate with explicit purpose.
- **Context Preservation**: Drawer sliding in (250ms) to preserve the underlying list view.
- **Attention Direction**: A gentle pulse (`certaintyPulse`) on a field to say "Look here, I did this for you."
- **Progression**: The status ring filling up to show momentum.

We NEVER animate for decoration. 

## 2. Calm UI
Software should not shout. As confidence increases, UI noise must decrease.
- **Low Confidence (< 70%)**: Ask the user. Do not auto-fill.
- **Medium Confidence (70% - 94%)**: Auto-fill, but display a Confidence Chip so the user knows *why*.
- **High Confidence (> 95%)**: Silent Automation. Do not show a chip. Do not pulse aggressively. Just do the work.

## 3. Latency Masking
Software must feel instantaneous.
- Drawer opening must trigger immediately on click, even if data is loading (show skeleton inside).
- Inputs must autofocus *before* transitions finish, so users typing at high speed never lose keystrokes.
- Network saves should be optimistic in the UI whenever safe.

## 4. Calm Mode (Future Vision)
The OS will track user mastery. 
- Day 1: The UI is a **Teacher**. It explains everything.
- Day 1000: The UI is a **Power Tool**. It hides hints, disables tooltips, and maximizes screen real estate for speed.
