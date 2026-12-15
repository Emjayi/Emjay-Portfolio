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
      en: "Scroll the storefront in its native dark theme. The phone preview closes in on the floating cart bar.",
      fa: "مرور ویترین در حالت تیره؛ در نسخهٔ موبایل، نمای نزدیک نوار سبد خرید را هم می‌بینید.",
    },
  },
  {
    slug: "chapsense", portrait: true,
    description: {
      en: "Scroll through the print-order homepage to see how it introduces the QR workflow.",
      fa: "مرور صفحهٔ سفارش چاپ و معرفی مراحل ثبت سفارش با کد QR.",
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
      en: "A slow, continuous pass through Petros’s About page shows the 3D models in motion. The shop is not shown.",
      fa: "مرور آرام صفحهٔ دربارهٔ پطروس و حرکت مدل‌های سه‌بعدی، بدون نمایش فروشگاه.",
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
    description: { en: "Photography from the homepage and public work gallery, with live menu browsing in the phone version.", fa: "نمای صفحهٔ اصلی عکاسی و گالری نمونه‌کارها؛ در نسخهٔ موبایل، منو را هم می‌بینید." },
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
    description: { en: "A close-up of the specialist product grid on desktop, with real storefront scrolling in the phone version.", fa: "نمای نزدیک محصولات تخصصی در دسکتاپ و مرور واقعی فروشگاه در نسخهٔ موبایل." },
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
  const folder = `/video/projects/${slug}`
  const project = slug.replace(/-mobile$/, "")
  const interaction = project === "pooladsazeh" || project === "morph-architects"
  const newPortrait = (project === "alirezas-portfolio" || project === "takfazkala" || project === "guard-home") && slug.endsWith("-mobile")
  const version = project === "petros" ? "?cut=slow-study" :
    interaction || newPortrait ? "?cut=native" :
    darkCuts.has(project) ? "?cut=dark" : scrollCuts.has(project) ? "?cut=scroll" : ""
  const posterVersion = project === "petros" ? "?cut=scroll" :
    slug === "baroque-mobile" ? "?cut=baroque10-portrait" : version
  return {
    src: `${folder}.mp4${version}`,
    webm: `${folder}.webm${version}`,
    poster: `${folder}.webp${posterVersion}`,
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
