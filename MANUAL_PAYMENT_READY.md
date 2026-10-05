# ✅ MANUAL PAYMENT SYSTEM - TAYYOR

## Qisqacha

Manual Payment System to''liq implement qilindi va ishga tayyor!

## Setup Qadamlari

### 1. Dependencies Install
```bash
npm install
```

### 2. Database Migration
```bash
npx prisma generate
npx prisma db push
```

### 3. .env File Setup
`.env` faylini yarating:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/vimora?schema=public"
AUTH_SECRET="your-32-character-secret-here"
NEXT_PUBLIC_APP_URL="http://localhost:3000"

# Telegram Bot (optional)
TELEGRAM_BOT_TOKEN=""
TELEGRAM_ADMIN_CHAT_ID=""
```

### 4. Upload Directory
```bash
mkdir public/uploads/receipts
```

### 5. Run Development Server
```bash
npm run dev
```

## Flow

### User Flow:
1. Template tanlaydi
2. Order formani to''ldiradi
3. Order Success sahifaga yo''naltiriladi
4. "To''lovga o''tish" tugmasini bosadi
5. Payment sahifasida karta ma''lumotlarini ko''radi
6. Bank orqali pul o''tkazadi
7. To''lov chekini yuklaydi
8. Admin tekshiradi va tasdiqlaydi
9. Taklifnoma yaratish imkoni ochiladi

### Admin Flow:
1. Telegram''da yangi to''lov xabarnomasi (optional)
2. /admin/payments sahifasiga kiradi
3. Payment''ni ko''radi va chekni tekshiradi
4. Tasdiqlaydi yoki rad etadi
5. Order avtomatik faollashadi

## Kerakli O''zgarishlar

### Karta Ma''lumotlarini O''zgartiring:
`app/(public)/payment/[orderId]/manual-payment-form.tsx` - 13-14 qatorlar:

```typescript
const CARD_NUMBER = "8600 **** **** 1234"; // Real karta
const CARD_HOLDER = "VIMORA PLATFORM"; // Real ism
```

## Test Qiling

1. Order yarating: http://localhost:3000/templates
2. Payment sahifasiga o''ting
3. Chek yuklang
4. Admin panel''da ko''ring: http://localhost:3000/admin/payments
5. Tasdiqlang

## Barcha Fayllar

✅ Database schema updated
✅ Backend services created  
✅ API endpoints ready
✅ Admin panel integrated
✅ User payment UI created
✅ Telegram bot ready
✅ Order flow connected

TAYYOR! 🎉