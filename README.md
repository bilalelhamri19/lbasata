# البساطة | AL BASATA

مجلة رقمية عربية تُعنى بالبساطة، الوعي، علم النفس، التطوير الذاتي، والتأملات الهادئة.

> «في البساطة جمال، وفي الوعي حياة.»

## التشغيل محلياً
```bash
npm install
npm start
```

## البناء للإنتاج
```bash
npm run build
```

## الربط المستقبلي بقاعدة بيانات (Supabase)
المشروع يستخدم حالياً `localStorage` عبر [src/services/contentService.js](src/services/contentService.js). للربط مع Supabase مستقبلاً، يمكنك إنشاء الجداول التالية في SQL Editor:

```sql
create table categories (
  id text primary key,
  name text not null,
  slug text unique not null,
  description text
);

create table articles (
  id text primary key,
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null,
  category_id text references categories(id),
  author text,
  date date default current_date,
  reading_time text,
  cover_image text,
  featured boolean default false,
  published boolean default true
);

create table newsletter_subscribers (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  created_at timestamp with time zone default now()
);
```
