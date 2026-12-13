---
title: سلام دنیا؛ شروع توسعه وب با HTML، CSS و JavaScript
description: با سه لایه اصلی وب آشنا شوید و اولین صفحه تعاملی خود را با سه فایل کوچک بسازید.
date: 2024-01-15
author: محمدجواد سپاهی
category: برنامه‌نویسی
tags: [توسعه وب, HTML, CSS, JavaScript, مقدماتی]
image: /products/1.jpg
---
برای ساخت اولین صفحه لازم نیست از فریم‌ورک شروع کنید. سه فایل کافی است: یکی برای محتوا، یکی برای ظاهر و دیگری برای رفتار صفحه.

## HTML: ساختار و معنا

HTML مشخص می‌کند چه چیزی عنوان، پاراگراف یا دکمه است. ساختار معنایی هم خواندن کد را آسان‌تر می‌کند و هم به مرورگر و فناوری‌های کمکی اطلاعات می‌دهد.

یک فایل به نام `index.html` بسازید و این مثال را داخلش قرار دهید:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My First Webpage</title>
</head>
<body>
    <h1>Hello, World!</h1>
    <p>This is my first webpage.</p>
</body>
</html>
```

## CSS: ظاهر و چیدمان

CSS رنگ، اندازه، فاصله و جای عناصر را تعیین می‌کند. در همان پوشه، فایل `styles.css` را بسازید. اگر نمونه را برای محتوای فارسی استفاده می‌کنید، زبان و جهت سند را متناسب با آن تعیین کنید.

```css
body {
    font-family: Arial, sans-serif;
    background-color: #f0f0f0;
    margin: 0;
    padding: 20px;
}

h1 {
    color: #333;
    text-align: center;
}

p {
    color: #666;
    line-height: 1.6;
}
```

## JavaScript: تعامل

حالا فایل `script.js` را بسازید. این مثال منتظر آماده‌شدن محتوا می‌ماند و پس از کلیک روی دکمه، پیام داخل صفحه را تغییر می‌دهد.

```javascript
// Simple JavaScript example
document.addEventListener('DOMContentLoaded', function() {
    const button = document.getElementById('clickMe');
    const message = document.getElementById('message');
    
    button.addEventListener('click', function() {
        message.textContent = 'Hello from JavaScript!';
    });
});
```

## نتیجه را ببینید و تغییر دهید

هر سه فایل را در یک پوشه بگذارید و `index.html` را در مرورگر باز کنید. دکمه را امتحان کنید. سپس متن پیام یا رنگ پس‌زمینه را عوض کنید و صفحه را دوباره بارگذاری کنید. تغییر کوچک و بررسی فوری، بهترین راه فهمیدن رابطه بین این سه فایل است.

## ابزارهایی که به کار می‌آیند

- یک ویرایشگر مانند [VS Code](https://code.visualstudio.com/) برای جابه‌جایی راحت بین فایل‌ها
- ابزار توسعه مرورگر برای دیدن ساختار HTML، استایل‌ها و خطاهای JavaScript
- [MDN](https://developer.mozilla.org/) برای مراجعه به توضیحات HTML، CSS و JavaScript
- [freeCodeCamp](https://www.freecodecamp.org/) برای تمرین مرحله‌به‌مرحله

اگر ظاهر یا رفتار صفحه درست نبود، ابتدا نام و مسیر فایل‌ها را در HTML بررسی کنید. بعد سراغ کنسول مرورگر بروید. به‌جای کپی‌کردن یک پروژه بزرگ، از همین مثال کوچک شروع کنید و هر بار تنها یک قابلیت اضافه کنید.
