import {
  AlignLeft, Braces, Calculator, Clock3, Code2, Crop, FileText, Hourglass, KeyRound,
  Link2, List, Paintbrush, Palette, QrCode, Quote, Ruler, Timer, Wallet, Zap
} from "lucide-react";

export const toolGroups = ["Development", "Writing", "Design", "Everyday"] as const;

type Group = (typeof toolGroups)[number];
type Tool = {
  id: string;
  title: string;
  description: string;
  group: Group;
  icon: typeof Link2;
  keywords?: string;
  featured?: boolean;
  live?: boolean;
};

export const toolList: Tool[] = [
  { id: "timestamp-converter", title: "Timestamp Converter", description: "Convert Unix seconds, milliseconds, and ISO dates. See UTC and your local time together.", group: "Development", icon: Clock3, keywords: "epoch datetime time zone date", featured: true },
  { id: "url-builder", title: "URL Builder", description: "Add query parameters or campaign tags without fighting percent-encoding.", group: "Development", icon: Link2, keywords: "utm campaign tracked query link encode", featured: true },
  { id: "text-stats", title: "Text Stats", description: "Count words, characters, lines, and UTF-8 bytes. Get a quick reading-time estimate.", group: "Writing", icon: AlignLeft, keywords: "word counter textarea bytes reading time unicode multilingual", featured: true },
  { id: "json-formatter", title: "JSON Formatter", description: "Validate and indent JSON for easier reading.", group: "Development", icon: Braces },
  { id: "regex-tester", title: "Regular Expression Tester", description: "Check a pattern against a sample of text.", group: "Development", icon: Code2, keywords: "regex regexp match" },
  { id: "pass-gen", title: "Password Generator", description: "Generate a random password on your device.", group: "Development", icon: KeyRound, keywords: "random cryptographic security" },
  { id: "markdown-previewer", title: "Markdown Previewer", description: "Write Markdown with a preview next to it.", group: "Writing", icon: FileText },
  { id: "string-splitter", title: "String Splitter", description: "Split a block of text at a delimiter.", group: "Writing", icon: List, keywords: "delimiter comma newline" },
  { id: "quote-gen", title: "Quote Generator", description: "Pick a short quote from a small offline collection.", group: "Writing", icon: Quote },
  { id: "lorem-ipsum-gen", title: "Lorem Ipsum Generator", description: "Make placeholder copy for a mockup or layout.", group: "Writing", icon: AlignLeft, keywords: "placeholder filler dummy text" },
  { id: "img-compressor", title: "Image Compressor", description: "Shrink an image to make it easier to upload or share.", group: "Design", icon: Crop, keywords: "compress resize jpg png webp image" },
  { id: "color-picker", title: "Color Picker", description: "Pick a color and read its hex value.", group: "Design", icon: Paintbrush, keywords: "colour hex rgb swatch" },
  { id: "css-gradient-gen", title: "CSS Gradient Generator", description: "Preview a two-color gradient and get the CSS.", group: "Design", icon: Palette, keywords: "colour color gradient css" },
  { id: "qr-code-gen", title: "QR Code Generator", description: "Turn text or a link into a scannable QR code.", group: "Design", icon: QrCode },
  { id: "calculator", title: "Calculator", description: "Do quick arithmetic with a simple keypad.", group: "Everyday", icon: Calculator },
  { id: "unit-converter", title: "Unit Converter", description: "Convert length, mass, volume, time, and temperature.", group: "Everyday", icon: Ruler, keywords: "metric measurement degrees distance" },
  { id: "countdown", title: "Countdown Timer", description: "Count down to a deadline, break, or next step.", group: "Everyday", icon: Hourglass },
  { id: "pomodoro", title: "Pomodoro Timer", description: "Use short focus sessions and timed breaks.", group: "Everyday", icon: Timer, keywords: "25 minutes focus productivity" },
  { id: "cur-converter", title: "Currency Converter", description: "Convert US dollars using published exchange rates.", group: "Everyday", icon: Wallet, keywords: "money foreign fx usd eur", live: true },
  { id: "exp-tracker", title: "Expense Tracker", description: "Add expenses and see the running total.", group: "Everyday", icon: Zap, keywords: "cost spending personal finance" },
];

export const aliases = new Map([
  ["password-generator", "pass-gen"],
  ["countdown-timer", "countdown"],
  ["image-compressor", "img-compressor"],
  ["currency-converter", "cur-converter"],
  ["expense-tracker", "exp-tracker"],
  ["pomodoro-timer", "pomodoro"],
  ["qr-code-generator", "qr-code-gen"],
  ["quote-generator", "quote-gen"],
  ["random-quote-generator", "quote-gen"],
  ["lorem-ipsum-generator", "lorem-ipsum-gen"],
  ["css-gradient-generator", "css-gradient-gen"],
  ["regular-expression-tester", "regex-tester"],
  ["unix-timestamp-converter", "timestamp-converter"],
  ["utm-builder", "url-builder"],
  ["word-counter", "text-stats"],
]);

export function getTool(id?: string) {
  return toolList.find((tool) => tool.id === id);
}
