import { curatedShowcases, showcaseAsset } from "./showcase-curation"

export interface MotionAsset {
  src: string
  webm: string
  poster: string
}

export interface ProjectPreview extends MotionAsset {
  mobile?: MotionAsset
  teaserSeconds?: number
  kind?: "screenshots" | "archive"
  description: { en: string; fa: string }
}

interface Clip {
  slug: string
  portrait?: boolean
  teaserSeconds?: number
  kind?: "screenshots" | "archive"
  description: ProjectPreview["description"]
}

const clips: Clip[] = [
  {
    slug: "sol-studio", portrait: true, kind: "archive",
    description: { en: "Animated archival captures of the public studio homepage.", fa: "تصاویر متحرک آرشیوی صفحهٔ عمومی سل استودیو." },
  },
  {
    slug: "torghabe-bazar", portrait: true,
    description: {
      en: "Browse the live dark catalog on desktop and see the floating purchase controls as the phone product page scrolls.",
      fa: "مرور کاتالوگ واقعی در حالت تیره و نمایش نوار شناور خرید هنگام پیمایش صفحهٔ محصول در موبایل.",
    },
  },
  {
    slug: "chapsense", portrait: true,
    description: {
      en: "The public homepage and phone walkthrough show how ChapSense introduces QR print orders.",
      fa: "صفحهٔ عمومی و راهنمای موبایل مراحل سفارش چاپ با کد QR را نشان می‌دهند.",
    },
  },
  {
    slug: "kerpino-mvp", portrait: true,
    description: {
      en: "Scroll through Kerpino’s dark landing page into the room planner’s feature overview.",
      fa: "مرور نسخهٔ تیرهٔ صفحهٔ اصلی کرپینو، از بخش اول تا معرفی امکانات طراحی اتاق.",
    },
  },
  {
    slug: "baroque", portrait: true,
    description: {
      en: "The mobile cover shows the Baroque 10 building at blue hour. The video follows the real horizontal project gallery.",
      fa: "جلد موبایل، نمای باروک ۱۰ را در گرگ‌ومیش نشان می‌دهد. ویدیو مرور گالری افقی واقعی پروژه‌هاست.",
    },
  },
  {
    slug: "petros", portrait: true, teaserSeconds: 8,
    description: {
      en: "A complete native scroll through the red Petros homepage, from its opening artwork to the support and contact section at the bottom.",
      fa: "پیمایش کامل صفحهٔ اصلی قرمز پطروس، از تصویر آغازین تا بخش پشتیبانی و تماس در انتهای صفحه.",
    },
  },
  {
    slug: "rayler", portrait: true,
    description: {
      en: "Scroll from Rayler’s dark public landing page into its product introduction.",
      fa: "مرور نسخهٔ تیرهٔ صفحهٔ عمومی ریلر، از بخش اول تا معرفی محصول.",
    },
  },
  {
    slug: "smart-cafe-menu", portrait: true,
    description: {
      en: "Scroll the café menu in its native dark theme, from the featured items into the product grid.",
      fa: "مرور منوی کافی‌شاپ در حالت تیره، از آیتم‌های ویژه تا شبکهٔ محصولات.",
    },
  },
  {
    slug: "my-portfolio", portrait: true,
    description: { en: "Scroll the dark portfolio homepage from the hero into the project index.", fa: "مرور صفحهٔ اول تیره، از بخش معرفی تا فهرست پروژه‌ها." },
  },
  {
    slug: "alirezas-portfolio", portrait: true, kind: "screenshots",
    description: { en: "Native scrolling through Alireza Rafaei’s commercial photography gallery on both screens.", fa: "مرور طبیعی گالری عکاسی تجاری علیرضا رفایی در دسکتاپ و موبایل." },
  },
  {
    slug: "morph-architects", portrait: true,
    description: { en: "Open the thumbnail rail and select a Café Morph photo in the site’s native dark theme.", fa: "باز کردن نوار بندانگشتی‌ها و انتخاب یکی از عکس‌های کافه مورف در حالت تیرهٔ سایت." },
  },
  {
    slug: "pooladsazeh", portrait: true,
    description: { en: "Enter Poolad’s site through its animated entrance and open its actual navigation menu.", fa: "ورود به سایت پولاد از ورودی متحرک و باز کردن منوی خود سایت." },
  },
  {
    slug: "takfazkala", portrait: true, kind: "screenshots",
    description: { en: "The specialist catalog on desktop, and a scroll through a real circuit-breaker product page on the phone.", fa: "نمای کاتالوگ تخصصی در دسکتاپ و مرور صفحهٔ واقعی کلید مینیاتوری در موبایل." },
  },
  {
    slug: "guard-home", portrait: true, kind: "archive",
    description: { en: "The desktop preview shows the archived storefront. The phone preview shows the live dark category navigation.", fa: "نسخهٔ دسکتاپ ویترین آرشیوی را نشان می‌دهد و نسخهٔ موبایل مرور دسته‌بندی‌ها را در حالت تیره." },
  },
]

// Change the URL of recut media so a previously cached preview cannot linger after release.
const scrollCuts = new Set([
  "torghabe-bazar", "chapsense", "kerpino-mvp", "baroque",
  "petros", "rayler", "smart-cafe-menu", "my-portfolio",
])

const darkCuts = new Set(["torghabe-bazar", "kerpino-mvp", "rayler", "smart-cafe-menu", "morph-architects"])

const asset = (slug: string): MotionAsset => {
  const project = slug.replace(/-mobile$/, "")
  const side = slug.endsWith("-mobile") ? "mobile" : "desktop"
  const stem = project === "petros" ? (side === "mobile" ? "petros-home-mobile" : "petros-home") : slug
  const folder = `/video/projects/${stem}`
  const showcase = curatedShowcases[project]?.[side]
  const interaction = project === "pooladsazeh" || project === "morph-architects"
  const newPortrait = (project === "alirezas-portfolio" || project === "takfazkala" || project === "guard-home") && slug.endsWith("-mobile")
  const version = showcase?.motion ? "?cut=curated" : project === "petros" ? "?cut=home-footer" :
    interaction || newPortrait ? "?cut=native" :
    darkCuts.has(project) ? "?cut=dark" : scrollCuts.has(project) ? "?cut=scroll" : ""
  const posterVersion = project === "petros" ? "?cut=home-footer" :
    slug === "baroque-mobile" ? "?cut=baroque10-portrait" : version
  return {
    src: `${folder}.mp4${version}`,
    webm: `${folder}.webm${version}`,
    poster: showcase?.poster ? showcaseAsset(project,side) : `${folder}.webp${posterVersion}`,
  }
}

const previews = new Map<string, ProjectPreview>(
  clips.map(({ slug, portrait, ...clip }) => [
    slug,
    {
      ...clip,
      ...asset(slug),
      ...(portrait ? { mobile: asset(slug + "-mobile") } : {}),
    },
  ])
)

export function projectPreview(slug: string) {
  return previews.get(slug)
}
