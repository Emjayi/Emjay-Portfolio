// Recently recaptured public screens that cleared editorial review.
type Side = "desktop" | "mobile"
type EditorialChoice = { leading: boolean; poster: boolean; motion: boolean; en: string; fa: string }
export const curatedShowcases: Record<string, Partial<Record<Side,EditorialChoice>>> = {
  "alirezas-portfolio": {
    "desktop": {
      "leading": true,
      "poster": true,
      "motion": true,
      "en": "Alireza Rafaei’s commercial photography gallery, with commissioned work arranged in its desktop grid.",
      "fa": "گالری عکاسی تجاری علیرضا رفایی و چیدمان نمونه‌کارهای سفارشی در دسکتاپ."
    },
    "mobile": {
      "leading": true,
      "poster": true,
      "motion": true,
      "en": "The commercial gallery on a phone, showing the narrow column and close-up automotive photography.",
      "fa": "نسخهٔ موبایل گالری تجاری با چیدمان تک‌ستونه و عکس‌های نمای نزدیک خودرو."
    }
  },
  "chapsense": {
    "desktop": {
      "leading": true,
      "poster": true,
      "motion": true,
      "en": "ChapSense’s public landing page and its illustrated print-order interface. This is not a signed-in dashboard.",
      "fa": "صفحهٔ عمومی چاپ‌سنس و تصویر رابط سفارش چاپ؛ این نما داشبوردِ پس از ورود نیست."
    },
    "mobile": {
      "leading": true,
      "poster": true,
      "motion": true,
      "en": "The mobile QR print-order guide, showing the steps from entering a shop code to submitting a document.",
      "fa": "راهنمای موبایل سفارش چاپ با QR، از واردکردن کد مرکز چاپ تا ارسال فایل."
    }
  },
  "torghabe-bazar": {
    "desktop": {
      "leading": true,
      "poster": true,
      "motion": true,
      "en": "The live dark storefront catalog with product tiles, discount badges, and the category filters.",
      "fa": "کاتالوگ واقعی ویترین تیره، همراه با کارت کالاها، نشان تخفیف و فیلتر دسته‌بندی."
    },
    "mobile": {
      "leading": true,
      "poster": true,
      "motion": true,
      "en": "A discounted product page showing the floating purchase controls and curved mobile navigation.",
      "fa": "صفحهٔ محصول تخفیف‌دار با کنترل‌های شناور خرید و نوار پایین قوسی در موبایل."
    }
  },
  "morph-architects": {
    "desktop": {
      "leading": true,
      "poster": true,
      "motion": false,
      "en": "Two architectural photographs from the actual Café Morph project view.",
      "fa": "دو تصویر معماری از صفحهٔ واقعی پروژهٔ کافه مورف."
    },
    "mobile": {
      "leading": true,
      "poster": true,
      "motion": false,
      "en": "The Café Morph photography gallery on a narrow screen, with the site’s original vertical navigation.",
      "fa": "گالری عکس کافه مورف در نمایشگر باریک، همراه با ناوبری عمودی خود سایت."
    }
  },
  "takfazkala": {
    "mobile": {
      "leading": true,
      "poster": true,
      "motion": true,
      "en": "A live circuit-breaker product page with its manufacturer image and mobile purchase layout.",
      "fa": "صفحهٔ واقعی محصول کلید مینیاتوری با تصویر سازنده و چیدمان خرید در موبایل."
    }
  },
  "rayler": {
    "desktop": {
      "leading": false,
      "poster": false,
      "motion": false,
      "en": "A public Rayler Studio product-photography example, part of the wider Rayler platform.",
      "fa": "نمونهٔ عمومی عکاسی محصول در استودیوی ریلر، یکی از امکانات پلتفرم ریلر."
    },
    "mobile": {
      "leading": false,
      "poster": false,
      "motion": false,
      "en": "The public Rayler Workspace introduction with its native mobile navigation.",
      "fa": "معرفی عمومی فضای کاری ریلر همراه با ناوبری بومی نسخهٔ موبایل."
    }
  },
  "kerpino-mvp": {
    "mobile": {
      "leading": false,
      "poster": false,
      "motion": false,
      "en": "Kerpino’s public room-dimension setup on a phone, before signing in.",
      "fa": "فرم عمومی تعیین اندازهٔ اتاق در موبایل کرپینو، پیش از ورود به حساب."
    }
  },
  "my-portfolio": {
    "desktop": {
      "leading": false,
      "poster": false,
      "motion": false,
      "en": "The redesigned project gallery, displaying the complete UI detail alongside its filmstrip.",
      "fa": "گالری بازطراحی‌شدهٔ نمونه‌کار که جزئیات کامل رابط را کنار تصاویر بندانگشتی نشان می‌دهد."
    },
    "mobile": {
      "leading": false,
      "poster": false,
      "motion": false,
      "en": "The same case-study gallery on a phone: full image, paging controls, and thumbnail strip together.",
      "fa": "همان گالری در موبایل؛ تصویر کامل، کنترل‌های جابه‌جایی و نوار بندانگشتی‌ها کنار هم."
    }
  }
}
export function showcaseAsset(slug:string, side:Side) { return `/images/case-studies/${slug}/showcase-${side}.webp` }
