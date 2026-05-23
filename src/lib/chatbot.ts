export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  text: string;
  time: string;
}

interface Rule {
  patterns: RegExp[];
  responses: string[];
}

const rules: Rule[] = [
  {
    patterns: [/\b(hi|hello|hey|yo|hola|sup)\b/i],
    responses: ["Hey there! 👋 How can I help you today?", "Hello! What's on your mind?", "Hi! Ask me anything."],
  },
  {
    patterns: [/how are you|how's it going|how do you do/i],
    responses: ["I'm running smoothly on pure if-else logic! How about you?", "Doing great — no neurons required. You?"],
  },
  {
    patterns: [/your name|who are you|what are you/i],
    responses: ["I'm Rulebot — a rule-based chatbot. No AI, just patterns. 🤖"],
  },
  {
    patterns: [/\b(time)\b/i],
    responses: [() => `It's ${new Date().toLocaleTimeString()} on my clock.`] as unknown as string[],
  },
  {
    patterns: [/\b(date|day|today)\b/i],
    responses: [() => `Today is ${new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" })}.`] as unknown as string[],
  },
  {
    patterns: [/joke|funny/i],
    responses: [
      "Why did the developer go broke? Because he used up all his cache. 💸",
      "I told my computer I needed a break — it said 'No problem, I'll go to sleep.' 😴",
      "Why do programmers prefer dark mode? Because light attracts bugs. 🐛",
    ],
  },
  {
    patterns: [/help|what can you do|commands/i],
    responses: [
      "I can chat about: greetings, time/date, jokes, weather, your name, and more. Try saying 'tell me a joke' or 'what's the time'.",
    ],
  },
  {
    patterns: [/weather/i],
    responses: ["I can't check live weather (I'm rule-based!), but I hope it's sunny where you are. ☀️"],
  },
  {
    patterns: [/thank(s| you)/i],
    responses: ["You're welcome! 🙌", "Anytime!", "Glad I could help."],
  },
  {
    patterns: [/\b(bye|goodbye|see ya|cya|later)\b/i],
    responses: ["Goodbye! 👋", "See you later!", "Take care!"],
  },
  {
    patterns: [/love you/i],
    responses: ["Aw, I'm just code — but ❤️ back!"],
  },
  {
    patterns: [/\b(\d+)\s*[\+\-\*\/]\s*(\d+)\b/],
    responses: [
      ((input: string) => {
        try {
          const match = input.match(/(\d+)\s*([\+\-\*\/])\s*(\d+)/);
          if (!match) return "Hmm, couldn't compute that.";
          const [, a, op, b] = match;
          const x = Number(a), y = Number(b);
          const r = op === "+" ? x + y : op === "-" ? x - y : op === "*" ? x * y : x / y;
          return `That equals ${r}.`;
        } catch {
          return "Math error!";
        }
      }) as unknown as string,
    ],
  },
];

const fallbacks = [
  "Hmm, I don't have a rule for that. Try 'help' to see what I know.",
  "I'm not sure how to respond — I only know a few patterns!",
  "That's beyond my if-else statements. Ask me something else?",
];

export function getBotResponse(input: string): string {
  const text = input.trim();
  if (!text) return "Say something!";
  for (const rule of rules) {
    for (const pattern of rule.patterns) {
      if (pattern.test(text)) {
        const pick = rule.responses[Math.floor(Math.random() * rule.responses.length)];
        if (typeof pick === "function") return (pick as (s: string) => string)(text);
        return pick;
      }
    }
  }
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}

export function nowTime(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}