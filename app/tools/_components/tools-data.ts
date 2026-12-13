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

const persianGroups: Record<Group, string> = {
  Development: "توسعه",
  Writing: "نوشتن",
  Design: "طراحی",
  Everyday: "روزمره",
};

const persianTools: Record<string, [string, string, string?]> = {
  "timestamp-converter": ["مبدل زمان یونیکس", "ثانیه و میلی‌ثانیهٔ یونیکس را به تاریخ استاندارد تبدیل کنید و زمان محلی و UTC را کنار هم ببینید.", "تایم استمپ تاریخ ساعت منطقه زمانی"],
  "url-builder": ["سازندهٔ لینک", "پارامترهای نشانی و برچسب‌های کمپین را بدون وارد کردن دستی کدهای نشانی اضافه کنید.", "یو ار ال یوآرال ردیابی کمپین"],
  "text-stats": ["آمار متن", "کلمه‌ها، نویسه‌ها، خط‌ها و بایت‌های UTF-8 را بشمارید و زمان مطالعه را تخمین بزنید.", "کلمه شمار تعداد کلمات تعداد حروف"],
  "json-formatter": ["قالب‌بندی JSON", "درستی ساختار JSON را بررسی کنید و آن را خواناتر کنید.", "جیسون جی‌سان مرتب کردن کد"],
  "regex-tester": ["آزمایش عبارت منظم", "یک الگو را روی متن نمونه امتحان کنید و موارد منطبق را ببینید.", "رجکس ریجکس عبارت باقاعده"],
  "pass-gen": ["سازندهٔ رمز عبور", "روی دستگاه خود یک رمز تصادفی بسازید.", "پسورد گذرواژه"],
  "markdown-previewer": ["پیش‌نمایش مارک‌داون", "مارک‌داون بنویسید و نتیجه را همان‌جا ببینید."],
  "string-splitter": ["جداساز متن", "بخش‌های متن را با جداکنندهٔ دلخواه از هم جدا کنید.", "رشته کاراکتر ویرگول"],
  "quote-gen": ["سازندهٔ نقل‌قول", "بدون اینترنت از میان جمله‌های کوتاه و ضرب‌المثل‌ها انتخاب کنید.", "جمله انگیزشی ضرب المثل"],
  "lorem-ipsum-gen": ["سازندهٔ متن نمونه", "برای ماکت و طرح اولیه، متن آزمایشی بسازید.", "لورم ایپسوم متن ساختگی"],
  "img-compressor": ["فشرده‌ساز تصویر", "حجم تصویر را برای بارگذاری یا اشتراک‌گذاری کم کنید.", "عکس کاهش حجم"],
  "color-picker": ["انتخاب‌گر رنگ", "رنگی انتخاب کنید و کد هگز آن را بخوانید.", "پالت رنگ هگز کد رنگ"],
  "css-gradient-gen": ["سازندهٔ گرادیان CSS", "گرادیان دورنگ را پیش‌نمایش کنید و کد CSS آن را بردارید.", "طیف رنگ شیب رنگ"],
  "qr-code-gen": ["سازندهٔ کد QR", "از متن یا لینک، کد QR قابل اسکن بسازید.", "کیو آر کد بارکد"],
  calculator: ["ماشین‌حساب", "حساب‌های ساده را با صفحه‌کلید انجام دهید."],
  "unit-converter": ["مبدل واحد", "واحدهای طول، جرم، حجم، زمان و دما را تبدیل کنید.", "اندازه گیری تبدیل"],
  countdown: ["شمارش معکوس", "تا پایان زمان یک کار، استراحت یا مهلت بشمارید.", "تایمر زمان‌سنج"],
  pomodoro: ["زمان‌سنج پومودورو", "برای تمرکز بهتر، زمان کارتان را بخش‌بندی کنید.", "گوجه تایمر بهره‌وری"],
  "cur-converter": ["مبدل ارز", "دلار آمریکا را با نرخ منتشرشده به ارزهای دیگر تبدیل کنید.", "دلار یورو پوند ریال نرخ ارز"],
  "exp-tracker": ["ثبت هزینه‌ها", "هزینه‌های خود را اضافه کنید و جمع آن‌ها را ببینید.", "خرج بودجه مالی"],
};

export function toolCopy(tool: Tool, locale: "en" | "fa") {
  const fa = locale === "fa" ? persianTools[tool.id] : undefined;
  return { title: fa?.[0] ?? tool.title, description: fa?.[1] ?? tool.description, keywords: fa?.[2] ?? "" };
}

export function groupCopy(group: Group, locale: "en" | "fa") {
  return locale === "fa" ? persianGroups[group] : group;
}

export function searchText(value: string) {
  return value.toLowerCase().replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/[\u200c\u200d]/g, " ").replace(/[\u064b-\u065f]/g, "");
}
