# VIMORA

O‘zbekiston bozori uchun production-oriented raqamli taklifnoma platformasi.

## Ishga tushirish

1. `.env.example` faylidan `.env` yarating.
2. PostgreSQL bazasini ishga tushirib `DATABASE_URL` kiriting.
3. `npm install`
4. `npm run db:push && npm run db:seed`
5. `npm run dev`

## Avtomatik buyurtma oqimi

Template checkout `/checkout/[slug]` orqali order yaratadi. Backend payment provider webhook/mock callback bilan paymentni tasdiqlagandan keyingina `/order/[id]/details` ma'lumot formasiga ruxsat beradi. Token order ownership vazifasini bajaradi; ma'lumotlar `/preview` orqali ko'riladi va `/generate` collision-safe public slug yaratadi. Yakuniy link `/order/success` sahifasida beriladi.

`VIMORA_REPOSITORY=local` local JSON store’dan foydalanadi. `PrismaRepository` production adapter uchun extension nuqtasi sifatida ajratilgan; Prisma schema’da OrderKind, CustomDesignRequest va Media relation mavjud.

Custom dizayn: `/custom-design`; admin boshqaruvi `/admin/custom-requests`. Media upload provider `LocalStorageProvider` orqali ishlaydi, S3 adapteri keyin ulanishi mumkin.

Demo administrator: `admin@vimora.uz` / `Vimora2026!`. Productionda `ADMIN_EMAIL`, `ADMIN_PASSWORD` va kamida 32 belgili `AUTH_SECRET` o‘rnating.

## Tayyor modullar

- Premium responsive landing, katalog va preview
- 9 bosqichli buyurtma formasi va private tracking
- Admin session, dashboard, order/customer/template/payment/media/analytics sahifalari
- Status va payment biznes qoidalari
- Noyob invitation URL, countdown, xarita, galereya, musiqa, share va RSVP
- Prisma PostgreSQL modeli, template versioning, audit/notification/payment modellari
- SEO metadata, sitemap, robots, error sahifalari va security headers

Hozirgi local demo store qayta ishga tushganda seed holatiga qaytadi. Prisma modeli production persistence uchun tayyor; deploy oldidan API repository qatlamini PostgreSQLga ulash kerak.
