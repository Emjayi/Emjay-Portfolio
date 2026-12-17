import { curatedShowcases } from "./showcase-curation"
import type { ProjectShot } from "./project-gallery"

const captions: Record<string, string> = {
  "rakhtrooz/home-desktop.webp": "کالکشن فصلی و ناوبری فروشگاه در دسکتاپ.",
  "rakhtrooz/shop-desktop.webp": "فهرست محصولات و فیلترهای فروشگاه.",
  "rakhtrooz/home-mobile.webp": "صفحهٔ اصلی فروشگاه و نوار ناوبری موبایل.",
  "rakhtrooz/product-mobile.webp": "صفحهٔ محصول، انتخاب سایز و افزودن به سبد در موبایل.",
  "sol-studio/landing-desktop.webp": "تصویر آرشیوی صفحهٔ عمومی سل استودیو در دسکتاپ، با معرفی برند و راهنمای خدمات.",
  "sol-studio/landing-mobile.webp": "تصویر آرشیوی صفحهٔ عمومی موبایل، با ناوبری واکنش‌گرا و دکمهٔ اقدام.",

  "torghabe-bazar/home-desktop.webp": "صفحهٔ اصلی طرقبه بازار با بنر فصلی و دسته‌بندی‌های خرید.",
  "torghabe-bazar/shop-desktop.webp": "کاتالوگ دسکتاپ با کارت‌های محصول، قیمت و فیلترهای کناری.",
  "torghabe-bazar/home-mobile.webp": "ویترین موبایل با دسته‌بندی سریع، کارت محصول و ناوبری شناور پایین.",
  "torghabe-bazar/product-mobile.webp": "صفحهٔ محصول با عکس و نوار ثابت خرید در موبایل.",
  "torghabe-bazar/seller-desktop.webp": "ویترین فروشگاه نمازی و گزیدهٔ محصولاتش.",
  "torghabe-bazar/blog-desktop.webp": "آرشیو نوشته‌ها با راهنمای تصویری خرید.",
  "torghabe-bazar/bottom-nav-closeup.webp": "نمای نزدیک منوی قوسی پایین، کنترل‌های ثابت خرید و پیشرفت تا ارسال رایگان.",
  "my-portfolio/home-desktop.webp": "صفحهٔ اول نمونه‌کارها با نشان نوشتاری متحرک.",
  "my-portfolio/about-desktop.webp": "صفحهٔ فعلی دربارهٔ من، همراه پرتره و بخش دریافت رزومه.",
  "my-portfolio/projects-desktop.webp": "آرشیوی: کارت‌های مطالعهٔ موردی پیش از بازطراحی تیرهٔ سایت.",
  "my-portfolio/case-study-mobile.webp": "آرشیوی: مطالعهٔ موردی باروک در چیدمان پیشین موبایل.",
  "my-portfolio/tools-desktop.webp": "فهرست ابزارهای تعاملی و سبک.",
  "my-portfolio/blog-dark-desktop.webp": "نمایهٔ وبلاگ در حالت تیره.",
  "petros/home-desktop.webp": "صفحهٔ اول قرمز پطروس، با ترکیب‌بندی گرامافون.",
  "petros/product-mobile.webp": "جزئیات محصول در موبایل با ترکیب‌بندی لایه‌ای و توضیحات.",
  "petros/gallery-desktop.webp": "گالری عکاسی غذایی برند.",
  "petros/about-3d-desktop.webp": "مدل‌های تعاملی سه‌بعدی صفحهٔ دربارهٔ ما، در دسکتاپ.",
  "petros/about-3d-mobile.webp": "مدل‌های تعاملی سه‌بعدی صفحهٔ دربارهٔ ما، در موبایل.",
  "kerpino-mvp/home-desktop.webp": "صفحهٔ اول روشن کرپینو و معرفی مسیر چیدمان اتاق.",
  "kerpino-mvp/room-planner-mobile.webp": "چیدمان‌گر اتاق در موبایل، با فیلدهای اندازه‌گیری در حالت تیره.",
  "kerpino-mvp/home-dark-desktop.webp": "پوستهٔ تیرهٔ صفحهٔ عمومی کرپینو.",
  "kerpino-mvp/faq-mobile.webp": "صفحهٔ قوانین و پرسش‌های متداول، با بخش بازشونده در موبایل.",
  "chapsense/home-desktop.webp": "صفحهٔ اصلی چاپ‌سنس برای مدیریت سفارش چاپ.",
  "chapsense/home-mobile.webp": "معرفی محصول و پیش‌نمایش مسیر سفارش مشتری در موبایل.",
  "chapsense/pos-desktop.webp": "معرفی عمومی اتصال کارت‌خوان.",
  "chapsense/qr-guide-mobile.webp": "راهنمای عمومی دریافت فایل مشتری با کد QR.",
  "chapsense/download-mobile.webp": "صفحهٔ دانلود عمومی برنامهٔ ویندوزی اپراتور.",
  "baroque/projects-desktop.webp": "گالری پروژه‌های معماری باروک و چیدمان تصویرمحور آن.",
  "baroque/project-detail-desktop.webp": "صفحهٔ یک پروژهٔ معماری همراه عکس و اطلاعات پروژه.",
  "baroque/project-detail-mobile.webp": "صفحهٔ پروژه روی موبایل با عکس معماری به عرض صفحه.",
  "baroque/construction-desktop.webp": "گالری افقی پیشرفت ساخت‌وساز.",
  "ramouz/home-desktop.webp": "صفحهٔ اول کافهٔ رموز با آیتم‌های منتخب منو.",
  "ramouz/menu-mobile.webp": "منوی واکنش‌گرا با کارت‌های تصویری دسته‌بندی.",
  "ramouz/menu-dark-desktop.webp": "مرور دسته‌های منو در حالت تیره و با عرض کامل.",
  "ramouz/item-detail-mobile.webp": "پنل جزئیات کروسان انتخاب‌شده در موبایل.",
  "ramouz/game-center-mobile.webp": "نمای بازی‌ها در منوی عمومی موبایل.",
  "rayler/home-desktop.webp": "صفحهٔ عمومی ریلر با موج بنفش در بخش اول.",
  "rayler/home-mobile.webp": "معرفی ریلر در موبایل با ناوبری شناور.",
  "rayler/studio-desktop.webp": "صفحهٔ معرفی عمومی استودیو.",
  "rayler/shop-desktop.webp": "کارت‌های محصول در فروشگاه عمومی.",
  "rayler/booking-mobile.webp": "صفحهٔ عمومی معرفی نوبت‌دهی در ریلر، در موبایل.",
  "alirezas-portfolio/home-desktop.webp": "نمونه‌کارهای عکاسی علیرضا رفایی در صفحهٔ تمام‌عرض، با یک عکس منتخب استودیویی.",
  "alirezas-portfolio/works-desktop.webp": "دسته‌های نمونه‌کار و تصویر تمام‌عرض استودیو در بخش آثار.",
  "takfazkala/product-grid-desktop.webp": "کارت‌ها، قیمت‌ها و دسته‌های تجهیزات برق تک‌فاز کالا.",
  "morph-architects/entrance-desktop.webp": "ورودی تک‌رنگ معماران مورف با عکس هوایی یک پروژه.",
  "morph-architects/work-gallery-desktop.webp": "گالری ناوبری فشرده و تک‌رنگ پروژه‌های مورف.",
  "morph-architects/cafe-morph-project-desktop.webp": "صفحهٔ پروژهٔ کافه مورف، با عکس معماری و ناوبری عمودی کنار صفحه.",
  "pooladsazeh/entrance-desktop.webp": "ورودی عمومی دوزبانهٔ پولاد سازه با هویت هندسی قرمز.",
}

export function localizedShot(shot: ProjectShot, fa: boolean): ProjectShot {
  const pick = /\/([^/]+)\/showcase-(desktop|mobile)\.webp$/.exec(shot.src)
  const fresh = pick ? curatedShowcases[pick[1]]?.[pick[2] as "desktop" | "mobile"]?.fa : undefined
  const caption = fa ? fresh ?? captions[shot.src.replace("/images/case-studies/", "")] : undefined
  return caption ? { ...shot, caption, alt: caption } : shot
}
