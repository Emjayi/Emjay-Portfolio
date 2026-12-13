---
title: مبانی React؛ کامپوننت، props و state
description: با مثال‌های JSX ببینید کامپوننت‌ها چگونه داده می‌گیرند، وضعیت را نگه می‌دارند و بخش‌های رابط را به‌روزرسانی می‌کنند.
date: 2024-01-20
author: محمدجواد سپاهی
category: برنامه‌نویسی
tags: [React, JavaScript, فرانت‌اند, کامپوننت, مدیریت وضعیت]
image: /products/2.jpg
---
React یک کتابخانه جاوااسکریپت برای ساخت رابط کاربری است. به‌جای نوشتن یک صفحه یکپارچه، رابط را به واحدهای کوچک تقسیم می‌کنید تا هر بخش کار مشخصی انجام دهد.

## کامپوننت

کامپوننت می‌تواند بخش کوچکی مثل یک کارت کاربر یا بخش بزرگی مثل کل یک صفحه باشد. در کد تازه معمولاً کامپوننت تابعی می‌نویسیم، ولی در پروژه‌های قدیمی‌تر ممکن است نمونه‌های کلاسی هم ببینید.

```jsx
// Functional Component
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}

// Class Component
class Welcome extends React.Component {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
```

## props: داده‌ای که از بیرون می‌آید

کامپوننت والد با props اطلاعاتی مثل نام و نقش کاربر را منتقل می‌کند. کامپوننت فرزند این ورودی‌ها را می‌خواند و آن‌ها را مستقیماً تغییر نمی‌دهد.

```jsx
function UserCard(props) {
  return (
    <div className="user-card">
      <h2>{props.name}</h2>
      <p>{props.email}</p>
      <span>{props.role}</span>
    </div>
  );
}

// Usage
<UserCard name="John Doe" email="john@example.com" role="Developer" />
```

## state: وضعیتی که تغییر می‌کند

مقدار شمارنده، متن فرم و باز یا بسته بودن یک پنجره نمونه‌هایی از state هستند. برای تغییر این مقادیر، از تابع به‌روزرسانی استفاده کنید تا React بتواند رابط را مطابق وضعیت جدید نمایش دهد. وقتی مقدار بعدی به مقدار قبلی وابسته است، فرم تابعیِ به‌روزرسانی انتخاب مطمئن‌تری است.

```jsx
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </div>
  );
}
```

یک فرم هم می‌تواند مقدار ورودی‌هایش را در state نگه دارد تا هنگام ارسال، آخرین مقدار در دسترس کامپوننت باشد:

```jsx
import { useState } from 'react';

function Form() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Name:', name, 'Email:', email);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
      />
      <button type="submit">Submit</button>
    </form>
  );
}
```

## بازآرایی رابط و اثرهای جانبی

وقتی ورودی یا وضعیت تغییر می‌کند، React خروجی کامپوننت را دوباره محاسبه و با نتیجه قبلی مقایسه می‌کند. سپس تغییرهای لازم را به DOM واقعی اعمال می‌کند. با `useEffect` می‌توان کامپوننت را با چیزی بیرون از React هماهنگ کرد؛ برای مثال دریافت داده مرتبط با شناسه کاربر:

```jsx
import { useState, useEffect } from 'react';

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`/api/users/${userId}`);
        const userData = await response.json();
        setUser(userData);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]);

  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;

  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}
```

برای کد تولید، علاوه بر حالت انتظار، خطا و تغییر سریع شناسه را هم مدیریت کنید تا پاسخ قدیمی جای اطلاعات تازه را نگیرد. برای محاسبه‌ای که فقط از props یا state به دست می‌آید، معمولاً به effect نیاز نیست.

## نمایش شرطی و فهرست‌ها

می‌توانید بر اساس وضعیت ورود کاربر، بخش متفاوتی از رابط را نشان دهید:

```jsx
function Greeting({ isLoggedIn }) {
  return (
    <div>
      {isLoggedIn ? (
        <h1>Welcome back!</h1>
      ) : (
        <h1>Please log in.</h1>
      )}
    </div>
  );
}
```

هنگام نمایش فهرست، برای هر عضو از یک `key` ثابت مانند شناسه داده استفاده کنید تا React بتواند آن را میان به‌روزرسانی‌ها دنبال کند.

```jsx
function TodoList({ todos }) {
  return (
    <ul>
      {todos.map(todo => (
        <li key={todo.id}>
          {todo.text}
        </li>
      ))}
    </ul>
  );
}
```

## شروع پروژه و قدم بعدی

در مثال نسخه انگلیسی هر دو روش شروع آمده‌اند. برای یک تمرین تازه از بخش Vite استفاده کنید؛ Create React App برای پروژه‌های جدید توصیه نمی‌شود.

```bash
# Using Create React App
npx create-react-app my-app
cd my-app
npm start

# Using Vite (recommended)
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```

یک فهرست ساده بسازید، داده را با props به کارت‌ها بدهید و با state امکان افزودن و فیلترکردن آن را فراهم کنید. اگر هر کامپوننت یک وظیفه روشن داشته باشد، تست و تغییر برنامه در مراحل بعد راحت‌تر می‌شود.
