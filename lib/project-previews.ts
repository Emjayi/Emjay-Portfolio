export interface MotionAsset {
  src: string
  webm: string
  poster: string
}

export interface ProjectPreview extends MotionAsset {
  mobile?: MotionAsset
  kind?: "screenshots" | "archive"
  description: { en: string; fa: string }
}

interface Clip {
  slug: string
  portrait?: boolean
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
      en: "Scroll the storefront. The phone preview closes in on the floating cart bar.",
      fa: "مرور ویترین؛ در نسخهٔ موبایل، نمای نزدیک نوار سبد خرید را هم می‌بینید.",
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
      en: "Scroll from the Kerpino landing hero into the room planner’s feature overview.",
      fa: "مرور صفحهٔ اصلی کرپینو، از بخش اول تا معرفی امکانات طراحی اتاق.",
    },
  },
  {
    slug: "baroque", portrait: true,
    description: {
      en: "Follow Baroque’s horizontal project gallery, with a closer look at the architecture cards on desktop.",
      fa: "مرور گالری افقی پروژه‌های باروک؛ در نسخهٔ دسکتاپ کارت‌های معماری از نزدیک دیده می‌شوند.",
    },
  },
  {
    slug: "petros", portrait: true,
    description: {
      en: "A slower pass through Petros’s About page shows the 3D models in motion. The shop is not shown.",
      fa: "مرور آرام‌تر صفحهٔ دربارهٔ پطروس و حرکت مدل‌های سه‌بعدی؛ فروشگاه نمایش داده نمی‌شود.",
    },
  },
  {
    slug: "rayler", portrait: true,
    description: {
      en: "Scroll from Rayler’s public landing hero into its product introduction.",
      fa: "مرور صفحهٔ عمومی ریلر، از بخش اول تا معرفی محصول.",
    },
  },
  {
    slug: "smart-cafe-menu", portrait: true,
    description: {
      en: "Scroll the café menu from the featured items into the product grid.",
      fa: "مرور منوی کافی‌شاپ، از آیتم‌های ویژه تا شبکهٔ محصولات.",
    },
  },
  {
    slug: "my-portfolio", portrait: true,
    description: { en: "Scroll the dark portfolio homepage from the hero into the project index.", fa: "مرور صفحهٔ اول تیره، از بخش معرفی تا فهرست پروژه‌ها." },
  },
  {
    slug: "alirezas-portfolio", kind: "screenshots",
    description: { en: "Animated close-ups of the photography homepage and its work gallery.", fa: "نماهای متحرک صفحهٔ اول عکاسی و گالری نمونه‌کارها." },
  },
  {
    slug: "morph-architects", kind: "screenshots",
    description: { en: "Animated screenshots from the entrance, work gallery, and Café Morph project.", fa: "تصاویر متحرک ورودی سایت، گالری آثار و صفحهٔ پروژهٔ کافه مورف." },
  },
  {
    slug: "pooladsazeh", kind: "screenshots",
    description: { en: "A detail push into the captured company homepage, not a live interaction.", fa: "نمای نزدیک از تصویر ثبت‌شدهٔ صفحهٔ اول شرکت، نه تعامل زنده." },
  },
  {
    slug: "takfazkala", kind: "screenshots",
    description: { en: "A detail push into the specialist product grid, based on a real capture.", fa: "نمای نزدیک از شبکهٔ محصولات تخصصی، بر پایهٔ تصویر واقعی فروشگاه." },
  },
  {
    slug: "guard-home", kind: "archive",
    description: { en: "An animated archival storefront capture. It does not show the current catalog or checkout.", fa: "تصویر متحرک آرشیوی ویترین؛ کاتالوگ و خرید فعلی را نشان نمی‌دهد." },
  },
]

// Change the URL of recut media so a previously cached preview cannot linger after release.
const scrollCuts = new Set([
  "torghabe-bazar", "chapsense", "kerpino-mvp", "baroque",
  "petros", "rayler", "smart-cafe-menu", "my-portfolio",
])

const asset = (slug: string): MotionAsset => {
  const folder = `/video/projects/${slug}`
  const version = scrollCuts.has(slug.replace(/-mobile$/, "")) ? "?cut=scroll" : ""
  return {
    src: `${folder}.mp4${version}`,
    webm: `${folder}.webm${version}`,
    poster: `${folder}.webp${version}`,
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
