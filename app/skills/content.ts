export const skills = [
  {
    slug: "context-handoff", title: "Context Handoff", fa: "بستهٔ تحویل کار",
    desc: "Turn an unfinished task into a compact handoff another agent can resume without rereading the whole chat.",
    descFa: "کار نیمه‌تمام را به یک بستهٔ کوتاه تبدیل کنید تا ایجنت بعدی بدون خواندن کل گفتگو ادامه دهد.",
    prompt: "Use context-handoff to package this task so another agent can resume it.",
  },
  {
    slug: "verify-the-change", title: "Verify the Change", fa: "راستی‌آزمایی تغییر",
    desc: "Build a small evidence trail that proves a fix works through the path real users take.",
    descFa: "با چند بررسی مستند نشان دهید تغییر از همان مسیری که کاربر طی می‌کند درست کار می‌کند.",
    prompt: "Use verify-the-change to confirm this fix from the user's entry point.",
  },
  {
    slug: "release-note-draft", title: "Release Note Draft", fa: "پیش‌نویس یادداشت انتشار",
    desc: "Translate a set of changes into accurate release notes that say what users gain and what they need to do.",
    descFa: "تغییرات فنی را به یادداشت انتشار دقیق تبدیل کنید تا کاربر نتیجه و اقدام لازم را بداند.",
    prompt: "Use release-note-draft to summarize the changes between these two refs.",
  },
] as const
