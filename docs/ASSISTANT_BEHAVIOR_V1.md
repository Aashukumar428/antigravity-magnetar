# Magnetar Assistant Behavior (V1)

The assistant in Magnetar OS is not a chatbot. It is a silent, omnipresent entity that observes the user's intent and paves the road ahead of them. 

Every action the assistant takes must answer three subconscious questions for the user:
1. **Why** did you suggest this?
2. **How confident** are you?
3. **Can I ignore it?**

## The Assistant Lifecycle

### 1. Typing (Intent Capture)
As the user begins interacting with primary intent fields (e.g., Item Name, Customer Name), the Assistant listens via a debounced observer stream.

### 2. Prediction (The Suggestion Engine)
The Suggestion Provider cross-references the intent against:
- Local Dictionary (Hardcoded/Regex rules)
- Historical Data (Previous items created)
- API/AI Providers (Future)

### 3. Confidence (Trust Calculation)
Every prediction receives a confidence score. 
- **> 95% (Green)**: The assistant is effectively certain (e.g., 145 past items matching "Laptop" all used "Electronics").
- **70% - 94% (Yellow)**: A strong correlation, but requires a human glance (e.g., "Brand Match").
- **< 70% (Red/Hidden)**: Low confidence. The assistant should either show a red warning chip or remain completely silent to avoid annoying the user.

### 4. Visual Feedback (Trust UI)
When the UI receives a high-confidence suggestion:
- **Certainty Animation**: The specific field lightly pulses or glows green for 300ms to draw the eye, signaling "I handled this for you."
- **Confidence Chip**: A small, inline chip appears (`🟢 98% Matched 145 Items`) establishing trust through reasoning.

### 5. User Override (The Correction Count KPI)
The user is always the final authority. If the user tabs into an auto-filled field and changes the value, the system registers a **Correction**.
- The ultimate KPI of the Assistant is **Suggestion Accuracy**.
- A high Correction Count means the Assistant is failing and causing frustration.

### 6. Learning (Future)
When an override occurs, an `AssistantCorrectedEvent` is dispatched to the Universal Timeline. Future machine learning layers will consume these events to adjust confidence weights dynamically.

---

## 🔮 The SKU Intelligence Engine (Future Vision)
Currently, SKUs are blindly auto-generated (`DEL-LAT`). 
In V2, the Assistant will treat SKUs as an intelligent deduction:
1. Category -> Electronics
2. Subcategory -> Laptop
3. Brand -> Dell
4. Series -> LAT
5. Next Running Number -> 00482
**Result:** `DL-LAP-LAT-00482`

This guarantees that product codes maintain semantic meaning and business structure, rather than just being random alphanumeric strings.
