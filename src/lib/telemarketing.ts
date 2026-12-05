export type TelemarketingScript = {
  id: string;
  title: string;
  duration: string;
  goal: string;
  text: string;
};

export const TELEMARKETING_SCRIPTS: TelemarketingScript[] = [
  {
    id: "cold-call-opener",
    title: "Cold Call Opener",
    duration: "30 sec",
    goal: "Introduce yourself and earn permission to continue.",
    text: "Hi, this is Jordan calling from BrightPath. Have I caught you at an okay time? I am reaching out because we help small teams make customer follow-up easier. I know this is an unexpected call, so could I take 30 seconds to explain why I thought it might be relevant? If it is not a fit, I will let you get back to your day.",
  },
  {
    id: "product-pitch",
    title: "Product Pitch",
    duration: "60 sec",
    goal: "Explain a clear benefit, then ask for a next step.",
    text: "Thanks for giving me a moment. BrightPath helps small teams keep customer follow-up organized, so fewer inquiries get lost between conversations. You can see what needs attention, set a reminder, and keep the context in one place. Teams use it to spend less time searching through messages and more time helping customers. I would be happy to show you how it works with a short, no-pressure walkthrough. Would a 15-minute demo next Tuesday or Wednesday work better for you?",
  },
  {
    id: "follow-up-call",
    title: "Follow-up Call",
    duration: "45 sec",
    goal: "Reconnect with permission and agree on a useful next step.",
    text: "Hi, this is Jordan from BrightPath. We spoke recently, and you asked me to call back this week. Is now still a convenient time? You mentioned that keeping track of customer follow-ups was taking extra time. I wanted to check whether that is still something you are looking to improve. If it is, we can set up a quick walkthrough and focus on your team's process. Would you prefer a short call later today or sometime tomorrow?",
  },
];

export const CALLER_OBJECTIONS = [
  {
    id: "busy",
    prompt: "I'm busy right now. What is this about?",
  },
  {
    id: "email",
    prompt: "Could you send me an email instead?",
  },
] as const;

export type CallerObjection = (typeof CALLER_OBJECTIONS)[number];

export function scoreObjectionResponse(response: string): boolean {
  const normalized = response.toLowerCase();
  const acknowledges =
    /\b(understand|sure|no problem|of course|absolutely|certainly|thanks|appreciate|hear you|that's fair)\b/u.test(
      normalized,
    );
  const respondsOrAsks =
    /\b(brief|quick|email|send|when|what time|later|tomorrow|today|minute|respect|schedule|follow up)\b/u.test(
      normalized,
    );
  return acknowledges && respondsOrAsks;
}

export function hasCallToAction(transcript: string): boolean {
  return /\b(book|schedule|demo|meeting|walkthrough|next step|calendar|available|follow up|call back|would you|could we|does .* work)\b/iu.test(
    transcript,
  );
}

export function getCallTone(wordsPerMinute: number, transcript: string): "Too fast" | "Too pushy" | "Good" {
  if (/\b(buy now|only today|you have to|guaranteed|no choice)\b/iu.test(transcript)) {
    return "Too pushy";
  }
  if (wordsPerMinute > 165) return "Too fast";
  return "Good";
}