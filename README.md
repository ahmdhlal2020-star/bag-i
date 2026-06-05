# 👜 جرد الشنط — Bags Inventory System

## خطوات الرفع (15 دقيقة)

---

## 1️⃣ Supabase — قاعدة البيانات

1. روح [supabase.com](https://supabase.com) → سجل مجاناً
2. اعمل **New Project** → سميه `bags-inventory`
3. بعد ما يتعمل، روح **SQL Editor**
4. انسخ كل محتوى ملف `SUPABASE_SETUP.sql` والصقه → اضغط **Run**
5. روح **Settings → API** وانسخ:
   - `Project URL`
   - `anon public` key

---

## 2️⃣ Vercel — الاستضافة

1. روح [vercel.com](https://vercel.com) → سجل بـ GitHub
2. ارفع الفولدر ده على GitHub (أو اسحبه مباشرة لـ Vercel)
3. في Vercel، روح **Environment Variables** وحط:

```
NEXT_PUBLIC_SUPABASE_URL = https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJxxxx...
OWNER_PASSWORD = اكتب_باسورد_قوي_هنا
TEAM_PASSWORD = باسورد_التيم_هنا
```

4. اضغط **Deploy** ✅

---

## 3️⃣ استخدام الموقع

### الأونر (إنت):
- افتح الموقع → اختار **الأونر** → حط الباسورد
- تقدر تضيف شنط، تعدل كميات، تحذف، وتشوف الداشبورد كامل

### التيم:
- افتحوا الموقع → اختاروا **التيم** → حطوا باسورد التيم
- يشوفوا المتاح بس ويضغطوا **بيعة** وبييجيلهم رسالة تأكيد

---

## الصلاحيات

| الوظيفة | الأونر | التيم |
|---|---|---|
| إضافة شنط | ✅ | ❌ |
| تعديل الكميات | ✅ | ❌ |
| حذف | ✅ | ❌ |
| داشبورد | ✅ | ❌ |
| تسجيل بيعة | ✅ | ✅ |
| شوف المتاح | ✅ | ✅ |

---

## لو عايز تغير الباسوردات

روح Vercel → Settings → Environment Variables → غير القيمة → Redeploy
