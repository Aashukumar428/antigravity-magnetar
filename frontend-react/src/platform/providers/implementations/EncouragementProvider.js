export const EncouragementProvider = {
  getMessage: (context = "completion") => {
    const messages = {
      completion: [
        "Every complete catalog begins with one item. 🚀",
        "You're building your company's future inventory. Nice work.",
        "Small steps. Great catalog.",
        "Precision in data means precision in business.",
        "Another asset successfully documented.",
        "Your workspace is looking more organized already."
      ],
      warning: [
        "Don't worry, you can always complete this later.",
        "We've saved your progress. Take your time.",
        "A few missing pieces, but you're on the right track."
      ],
      error: [
        "Take a breath. We can fix this together.",
        "Data entry has its moments. Let's try that again.",
        "No problem, let's correct this and move on."
      ]
    };

    const categoryMessages = messages[context] || messages.completion;
    const randomIndex = Math.floor(Math.random() * categoryMessages.length);
    return categoryMessages[randomIndex];
  }
};
