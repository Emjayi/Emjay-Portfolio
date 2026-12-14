import type { Locale } from "@/lib/locale"

type Group = "prepare" | "verify" | "media"
export type ToolId = "context-pack" | "transcript-cleaner" | "redact-text" | "json-formatter" | "text-diff" | "img-compressor" | "regex-tester"
type Copy = { title: string; summary: string; use: string; guide: string; limit: string; input: string; extra?: string }
type Entry = { id: ToolId; group: Group; api?: boolean; example: string; reference?: string; en: Copy; fa: Copy }
export const toolbox: readonly Entry[] = [
  {
    id:"context-pack", group:"prepare",api:true,
    example:"Compare the two checkout flows. Recommend one and state the trade-off. Use a short table.",reference:"Flow A: Guest checkout on one screen.\nFlow B: An account is required before payment.",
    en:{title:"AI Context Pack Builder",summary:"Turn a task and messy notes into one Markdown brief you can reuse across AI assistants.",use:"Hand off a project, start a clean chat, or send the same task to two models without rewriting your brief.",guide:"Put the goal, constraints, and expected answer in Task. Paste notes, logs, or excerpts into References. Copy the result into a new chat.",limit:"This organizes what you provide. It doesn’t summarize your notes or guarantee an assistant will ignore instructions embedded in a reference.",input:"Task and constraints",extra:"References and notes"},
    fa:{title:"سازندهٔ بستهٔ زمینه برای هوش مصنوعی",summary:"شرح کار و یادداشت‌ها را به یک بستهٔ مارک‌داون تبدیل کنید که در دستیارهای مختلف قابل استفاده باشد.",use:"برای تحویل پروژه، شروع یک گفت‌وگوی تازه یا مقایسهٔ پاسخ دو مدل بدون بازنویسی درخواست.",guide:"هدف، محدودیت‌ها و شکل پاسخ را در بخش کار بنویسید. یادداشت‌ها یا بخش‌هایی از اسناد را در منابع بگذارید و نتیجه را کپی کنید.",limit:"متن فقط ساختاربندی می‌شود؛ ابزار آن را خلاصه نمی‌کند و جلوی پیروی مدل از دستورهای پنهان در منابع را نمی‌گیرد.",input:"کار و محدودیت‌ها",extra:"منابع و یادداشت‌ها"},
  },{
    id:"transcript-cleaner",group:"prepare",api:true,example:"WEBVTT\n\n00:00:00.000 --> 00:00:02.500\nWe tested checkout on mobile.\n\n00:00:02.500 --> 00:00:05.000\nTwo buttons needed clearer labels.",
    en:{title:"SRT & VTT Transcript Cleaner",summary:"Strip subtitle counters and timecodes to make clean text for notes, translation, or an AI brief.",use:"Turn an exported subtitle file from a recorded meeting, YouTube video, or voice-over into readable one-caption-per-line text.",guide:"Paste SRT or VTT, or open a local subtitle file. Clean it, review the line breaks, then copy or download the plain text.",limit:"It doesn’t transcribe audio or fetch a video URL. Only identical adjacent captions are dropped; partial repetitions can remain.",input:"Subtitle or transcript text"},
    fa:{title:"پاک‌سازی زیرنویس SRT و VTT",summary:"شماره‌ها و زمان‌بندی زیرنویس را حذف کنید و متن آمادهٔ یادداشت، ترجمه یا ارسال به هوش مصنوعی بگیرید.",use:"زیرنویس یک جلسه، ویدیو یا نریشن را به متن خوانا تبدیل کنید؛ هر کپشن در یک خط.",guide:"متن SRT یا VTT را بچسبانید یا فایل محلی را باز کنید. پس از پاک‌سازی، نتیجه را بررسی و کپی یا دانلود کنید.",limit:"ابزار صدا را به متن تبدیل نمی‌کند و از لینک ویدیو چیزی نمی‌خواند. فقط کپشن‌های یکسانِ پشت سر هم حذف می‌شوند.",input:"متن زیرنویس یا رونوشت"},
  },{
    id:"redact-text",group:"prepare",api:true,example:"Contact team@example.com or ۰۹۱۲۱۲۳۴۵۶۷ for a review.",
    en:{title:"Private Text Redactor",summary:"Mask recognizable emails and phone numbers before dropping a message or log into an AI chat.",use:"Prepare a support conversation, handoff, or document excerpt without copying every contact detail into a model.",guide:"Paste a copy of the text, run redaction, then inspect it yourself before sharing. The original stays in the first pane.",limit:"This is not anonymization. It won’t reliably find names, addresses, secrets, IDs, or every phone format. Review manually.",input:"Text to review"},
    fa:{title:"پوشاندن اطلاعات تماس در متن",summary:"پیش از فرستادن پیام یا گزارش به هوش مصنوعی، ایمیل‌ها و شماره‌های تلفن قابل‌شناسایی را بپوشانید.",use:"گفت‌وگوی پشتیبانی، گزارش تحویل یا بخشی از سند را با اطلاعات تماس کمتر آماده کنید.",guide:"یک کپی از متن را وارد کنید، پوشاندن را اجرا کنید و پیش از اشتراک نتیجه را خودتان بررسی کنید.",limit:"این ابزار متن را ناشناس نمی‌کند؛ نام، نشانی، کلیدها، شناسه‌ها یا همهٔ قالب‌های شماره را پیدا نمی‌کند. بازبینی دستی لازم است.",input:"متن برای بازبینی"},
  },{
    id:"json-formatter",group:"verify",api:true,example:'[{"task":"Confirm mobile layout","owner":"Design","done":true},{"task":"Check sitemap","owner":"Engineering","done":false}]',
    en:{title:"JSON Formatter, Validator & CSV Export",summary:"Validate structured AI output, format or minify JSON, and turn an array of objects into spreadsheet rows.",use:"Clean a model response or API fixture before it goes into a pull request, spreadsheet, or another tool.",guide:"Paste raw JSON without Markdown fences. Choose Format, Minify, or CSV. CSV accepts an array of objects and collects the top-level keys as columns.",limit:"CSV serializes nested values as JSON and protects formula-like text. Plain JSON numbers use JavaScript precision; wrap exact IDs and decimal values in quotes.",input:"JSON input"},
    fa:{title:"قالب‌بندی و اعتبارسنجی JSON و خروجی CSV",summary:"خروجی ساختاریافتهٔ هوش مصنوعی را بررسی، مرتب یا فشرده کنید و از آرایهٔ آبجکت‌ها جدول بسازید.",use:"پاسخ مدل یا نمونهٔ API را پیش از استفاده در صفحه‌گسترده یا پروژه مرتب کنید.",guide:"JSON خام را بدون کادر مارک‌داون وارد کنید و حالت مرتب، فشرده یا CSV را انتخاب کنید. در حالت CSV کلیدهای سطح اول ستون می‌شوند.",limit:"دادهٔ تودرتو به‌صورت JSON می‌ماند و متن شبیه فرمول خنثی می‌شود. شناسه‌ها و اعشار دقیق را داخل گیومه بگذارید.",input:"ورودی JSON"},
  },{
    id:"text-diff",group:"verify",example:"Keep the mobile navigation.\nShow 10 items.",reference:"Keep the mobile navigation.\nShow 8 items.\nAdd a no-results message.",
    en:{title:"Text & Prompt Diff",summary:"Compare two versions line by line and see exactly what an AI edit added or removed.",use:"Review a rewritten prompt, release note, or AI-generated configuration before you replace the original.",guide:"Paste the original and the revision, then compare. Green plus lines are additions; red minus lines are removals.",limit:"Line-based comparison, up to 700 lines per side. Whitespace inside lines counts as a change.",input:"Original text",extra:"Revised text"},
    fa:{title:"مقایسهٔ نسخه‌های متن و پرامپت",summary:"دو نسخه را خط به خط مقایسه کنید و ببینید ویرایش هوش مصنوعی چه چیزهایی را اضافه یا حذف کرده است.",use:"پیش از جایگزینی متن اصلی، پرامپت، یادداشت انتشار یا تنظیمات تولیدشده با هوش مصنوعی را بررسی کنید.",guide:"متن اصلی و نسخهٔ تازه را وارد و مقایسه کنید. خطوط مثبت سبز اضافه شده‌اند و خطوط منفی قرمز حذف شده‌اند.",limit:"مقایسه خط‌به‌خط است و هر طرف تا ۷۰۰ خط پشتیبانی می‌شود. تغییر فاصلهٔ داخل خط هم نشان داده می‌شود.",input:"نسخهٔ اصلی",extra:"نسخهٔ تازه"},
  },{
    id:"regex-tester",group:"verify",example:"[A-Z]+-\\d+",reference:"Resolved: WEB-104, DESIGN-21. Still open: WEB-109.",
    en:{title:"JavaScript Regex Tester",summary:"Test a generated regular expression against real samples without freezing the page.",use:"Verify that a pattern catches the examples you intended before using it in a prompt or automation.",guide:"Enter a pattern without slashes, add a sample, and run. It uses JavaScript’s global flag and lists matches.",limit:"It uses JavaScript syntax, not Python or PCRE. Long-running patterns are stopped in a separate worker.",input:"Regular expression pattern"},
    fa:{title:"آزمایش عبارت منظم جاوااسکریپت",summary:"الگوی تولیدشده را با متن واقعی امتحان کنید، بدون اینکه صفحه قفل شود.",use:"پیش از استفاده از الگو در پرامپت یا اتوماسیون مطمئن شوید نمونه‌های موردنظر را پیدا می‌کند.",guide:"الگو را بدون اسلش وارد کنید، یک نمونه بدهید و آزمایش را اجرا کنید. موارد منطبق با پرچم global نمایش داده می‌شوند.",limit:"قواعد جاوااسکریپت اعمال می‌شوند، نه پایتون. الگوهای طولانی در پردازش پس‌زمینه متوقف می‌شوند.",input:"الگوی عبارت منظم"},
  },{
    id:"img-compressor",group:"media",example:"",
    en:{title:"Local Image Compressor",summary:"Shrink a screenshot or reference image before sharing it with a model, client, or teammate.",use:"Reduce a large screenshot or photo to make it quicker to attach without handing it to a conversion service.",guide:"Open a JPG, PNG, or WebP, choose a quality level, then compare input and output sizes and download.",limit:"Output depends on the source format and dimensions. Review small text in compressed screenshots before sharing.",input:"Local image"},
    fa:{title:"فشرده‌ساز محلی تصویر",summary:"پیش از ارسال تصویر به مدل، مشتری یا همکار، حجم اسکرین‌شات یا تصویر مرجع را پایین بیاورید.",use:"آماده‌کردن عکس‌ها و اسکرین‌شات‌های بزرگ برای ارسال، بدون سپردن فایل به سرویس تبدیل.",guide:"JPG، PNG یا WebP را باز کنید، درجهٔ کیفیت را انتخاب کنید و پس از دیدن حجم خروجی فایل را بگیرید.",limit:"نتیجه به قالب و اندازهٔ منبع بستگی دارد. خوانایی متن‌های ریز اسکرین‌شات را بعد از فشرده‌سازی بررسی کنید.",input:"تصویر محلی"},
  },
]

export const groups: Record<Group,Record<Locale,string>> = {
  prepare:{en:"Prepare context",fa:"آماده‌سازی محتوا"},
  verify:{en:"Check outputs",fa:"بررسی خروجی"},
  media:{en:"Prepare media",fa:"آماده‌سازی رسانه"},
}

export function findWorkbench(id: string): Entry {
  const tool = toolbox.find(item => item.id === id)
  if (!tool) throw new Error("Unknown toolbox component")
  return tool
}

export const retiredTools = [
  "calculator","unit-converter","countdown","countdown-timer","pomodoro","pomodoro-timer",
  "cur-converter","currency-converter","exp-tracker","expense-tracker","quote-gen","quote-generator","random-quote-generator",
  "lorem-ipsum-gen","lorem-ipsum-generator","color-picker","css-gradient-gen","css-gradient-generator",
  "qr-code-gen","qr-code-generator","pass-gen","password-generator","markdown-previewer","string-splitter",
  "timestamp-converter","unix-timestamp-converter","url-builder","utm-builder","text-stats","word-counter",
] as const
