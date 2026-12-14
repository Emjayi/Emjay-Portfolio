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
      en: "The storefront in motion: browse the catalog and take a closer look at a product.",
      fa: "نمای واقعی فروشگاه: مرور محصولات و دیدن جزئیات یک کالا از نزدیک.",
    },
  },
  {
    slug: "chapsense", portrait: true,
    description: {
      en: "From the print-order homepage to the guide explaining what happens after the QR scan.",
      fa: "از صفحهٔ سفارش چاپ تا راهنمای مراحل بعد از اسکن کد QR.",
    },
  },
  {
    slug: "kerpino-mvp", portrait: true,
    description: {
      en: "A quick look at Kerpino’s landing page and the room planner setup.",
      fa: "نمایی کوتاه از صفحهٔ اصلی کرپینو و تنظیمات اولیهٔ طراحی اتاق.",
    },
  },
  {
    slug: "baroque", portrait: true,
    description: {
      en: "Scroll through the architecture portfolio and zoom into the construction gallery.",
      fa: "مرور نمونه‌کارهای معماری و نمای نزدیک از گالری پروژه‌های در حال ساخت.",
    },
  },
  {
    slug: "petros", portrait: true,
    description: {
      en: "A short look at Petros’s 3D visuals in motion; the shop is not shown.",
      fa: "نمایی کوتاه از عناصر سه‌بعدی پطروس در حال حرکت؛ صفحهٔ فروشگاه نمایش داده نمی‌شود.",
    },
  },
  {
    slug: "rayler", portrait: true,
    description: {
      en: "Scroll through Rayler’s public landing page and its product sections.",
      fa: "مرور صفحهٔ عمومی ریلر و بخش‌های معرفی محصول.",
    },
  },
  {
    slug: "smart-cafe-menu", portrait: true,
    description: {
      en: "Browse the café menu and take a closer look at its category tiles.",
      fa: "مرور منوی کافی‌شاپ و دیدن دسته‌بندی‌ها از نزدیک.",
    },
  },
  {
    slug: "my-portfolio", portrait: true, kind: "screenshots",
    description: { en: "Animated captures of the current dark homepage, About page, and toolbox.", fa: "تصاویر متحرک صفحهٔ اول تیره، صفحهٔ دربارهٔ من و جعبه‌ابزار." },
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

const asset = (slug: string): MotionAsset => ({
  src: `/video/projects/${slug}.mp4`,
  webm: `/video/projects/${slug}.webm`,
  poster: `/video/projects/${slug}.webp`,
})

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
