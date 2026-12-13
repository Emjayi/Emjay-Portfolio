---
title: اصول طراحی برای توسعه‌دهندگان وب
description: از سلسله‌مراتب بصری و تایپوگرافی تا طراحی واکنش‌گرا و دسترس‌پذیری، با نمونه‌های کاربردی CSS.
date: 2024-01-25
author: محمدجواد سپاهی
category: طراحی
tags: [طراحی, رابط کاربری, تایپوگرافی, رنگ, دسترس‌پذیری]
image: /products/3.jpg
---
یک صفحه خوب فقط زیبا نیست. کاربر باید از همان نگاه اول بفهمد کجاست، کدام محتوا مهم‌تر است و برای انجام کارش باید کجا برود. این اصول کمک می‌کنند چنین صفحه‌ای بسازیم.

## سلسله‌مراتب بصری

عنوان، متن و دکمه اصلی نباید برای جلب توجه با هم رقابت کنند. با اندازه، وزن قلم، جای‌گیری و فاصله مشخص کنید کاربر اول، دوم و سوم چه چیزی را ببیند. کد زیر این تفاوت را برای عنوان اصلی و عنوان بخش‌ها نشان می‌دهد.

```css
/* Example of visual hierarchy */
.hero-title {
  font-size: 3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 1rem;
}

.section-title {
  font-size: 2rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 0.75rem;
}

.body-text {
  font-size: 1rem;
  font-weight: 400;
  color: #666;
  line-height: 1.6;
}
```

## تعادل و هم‌ترازی

یک خط مبنا برای لبه کارت‌ها و متن تعریف کنید تا صفحه مرتب به نظر برسد. تعادل همیشه به معنای تقارن نیست؛ گاهی یک تصویر بزرگ در کنار چند عنصر کوچک بهتر کار می‌کند. در نمونه زیر، عرض محتوا محدود شده و فاصله خالی اطراف آن حفظ می‌شود.

```css
/* Centered alignment example */
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
```

## تضاد و یکپارچگی

عمل اصلی را از عمل فرعی متمایز کنید و برای بخش‌های مشابه از طرح مشابه استفاده کنید. در مثال زیر، دو دکمه نقش‌های متفاوتی دارند. رنگ‌ها را پیش از استفاده در محصول واقعی با ابزار سنجش کنتراست بررسی کنید.

```css
/* High contrast example */
.button-primary {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 12px 24px;
  border-radius: 6px;
  font-weight: 600;
}

.button-secondary {
  background-color: transparent;
  color: #007bff;
  border: 2px solid #007bff;
  padding: 12px 24px;
  border-radius: 6px;
  font-weight: 600;
}
```

رنگ‌های تکرارشونده، اندازه‌ها و فاصله‌ها را به متغیر تبدیل کنید تا تغییر طراحی نیازمند ویرایش ده‌ها فایل نباشد.

```css
/* Design system variables */
:root {
  --primary-color: #007bff;
  --secondary-color: #6c757d;
  --success-color: #28a745;
  --danger-color: #dc3545;
  --warning-color: #ffc107;
  --info-color: #17a2b8;
  
  --font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-size-sm: 0.875rem;
  --font-size-base: 1rem;
  --font-size-lg: 1.125rem;
  --font-size-xl: 1.25rem;
  
  --spacing-xs: 0.25rem;
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;
}
```

## انتخاب رنگ

ابتدا یک رنگ پایه و یک رنگ تأکیدی انتخاب کنید. اگر از رنگ برای نمایش وضعیت استفاده می‌کنید، علاوه بر آن متن یا آیکون هم بگذارید تا حالت خطا، موفقیت یا هشدار فقط با تشخیص رنگ قابل درک نباشد. ترکیب تک‌رنگ راه ساده‌ای برای شروع است.

```css
/* Monochromatic color scheme */
.monochromatic {
  --primary: #2c3e50;
  --primary-light: #34495e;
  --primary-dark: #1a252f;
  --accent: #3498db;
}
```

## تایپوگرافی

خوانایی مقدم بر تزئین است. برای متن بلند، طول سطر را معقول نگه دارید، ارتفاع خطوط را طوری انتخاب کنید که چشم به‌سادگی به خط بعدی برود و تفاوت عنوان‌ها را تنها با رنگ نشان ندهید. در صفحه فارسی، شکل‌گیری حروف و اندازه اعداد و علائم را با محتوای واقعی امتحان کنید.

```css
/* Typography system */
body {
  font-family: var(--font-family);
  font-size: var(--font-size-base);
  line-height: 1.6;
  color: #333;
}

h1, h2, h3, h4, h5, h6 {
  font-weight: 600;
  line-height: 1.2;
  margin-bottom: var(--spacing-md);
}

h1 { font-size: 2.5rem; }
h2 { font-size: 2rem; }
h3 { font-size: 1.75rem; }
```

## طراحی واکنش‌گرا

از عرض کم شروع کنید و تنها در صورت نیاز چیدمان را در عرض‌های بزرگ‌تر تغییر دهید. به‌جای اتکا به چند اندازه ثابت دستگاه، زمانی ستون اضافه کنید که محتوا جا داشته باشد.

```css
/* Mobile-first responsive design */
.container {
  width: 100%;
  padding: var(--spacing-md);
}

/* Tablet and up */
@media (min-width: 768px) {
  .container {
    max-width: 720px;
    margin: 0 auto;
  }
}

/* Desktop and up */
@media (min-width: 1024px) {
  .container {
    max-width: 960px;
  }
}
```

شبکه زیر یک ستون در موبایل دارد و وقتی فضای کافی فراهم می‌شود، به دو و سپس سه ستون تغییر می‌کند.

```css
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-md);
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
```

## دسترس‌پذیری

فرم و منو را با صفحه‌کلید امتحان کنید. ترتیب حرکت فوکوس باید با ترتیب محتوا سازگار باشد و وضعیت فوکوس دیده شود. کنتراست متن عادی را دست‌کم ۴٫۵ به ۱ و متن بزرگ را دست‌کم ۳ به ۱ در نظر بگیرید.

```css
/* Focus styles */
button:focus,
a:focus,
input:focus {
  outline: 2px solid var(--primary-color);
  outline-offset: 2px;
}
```

## از کجا شروع کنیم؟

ابتدا وایرفریم بسازید تا ترتیب اطلاعات را بدون درگیرشدن با رنگ و جلوه‌ها آزمایش کنید. موارد تکراری را در یک سیستم طراحی کوچک جمع کنید. بعد، صفحه را در چند اندازه نمایشگر و با چند متن واقعی آزمایش کنید و بازخورد را در نسخه بعدی اعمال کنید.

- [Figma](https://www.figma.com/) برای طراحی و ساخت نمونه تعاملی
- [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) برای بررسی تضاد رنگ
- [Google Fonts](https://fonts.google.com/) برای مرور قلم‌ها

بهترین معیار این است که آیا کاربر برای رسیدن به هدفش کمتر مکث یا حدس می‌زند. اگر پاسخ مثبت باشد، طراحی به کارش آمده است.
