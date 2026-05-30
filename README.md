# 🌸 Date With Me — Romantik Sana Taklifi

Sevgilisiga interaktiv sana taklifi yuborish uchun yaratilgan to'liq stack veb-ilova. O'zbek tilida ishlaydi.

---

## Loyiha haqida

4 bosqichli sehrgar orqali sana taklifi yuboriladi:

1. **Step 1** — "Menga chiqasanmi?" (Yo'q tugmasi qochib yuradi)
2. **Step 2** — Sana va vaqt tanlash
3. **Step 3** — Ovqat tanlash (6 ta variant)
4. **Final** — Xulosa + konfetti animatsiyasi

Tasdiqlanganda backend Telegram botga xabar yuboradi va ma'lumotni SQLite bazaga saqlaydi.

---

## Tech Stack

| Qatlam | Texnologiya |
|--------|-------------|
| Frontend | React 19, Vite 8, Tailwind CSS 4 |
| Backend | Node.js, Express 5 |
| Baza | SQLite (better-sqlite3) |
| Bildirishnoma | Telegram Bot API |
| Animatsiya | canvas-confetti, CSS keyframes |

---

## Talablar

- **Node.js** v18 yoki undan yuqori — [nodejs.org](https://nodejs.org)
- **npm** v9+ (Node.js bilan birga keladi)
- Telegram boti va chat ID (quyida sozlash ko'rsatilgan)

Versiyani tekshirish:
```bash
node -v
npm -v
```

---

## O'rnatish va ishga tushirish

### 1. Reponi klonlash

```bash
git clone <repo-url>
cd date_with_me_app
```

Yoki loyiha papkasida bo'lsangiz, shu qadamni o'tkazib yuboring.

### 2. Paketlarni o'rnatish

```bash
npm install
```

> `better-sqlite3` native modul bo'lgani uchun o'rnatish biroz vaqt olishi mumkin. Bu normal holat.

### 3. `.env` faylini sozlash

Loyiha papkasida `.env` fayli bo'lishi kerak. Agar yo'q bo'lsa, yarating:

```bash
# Windows PowerShell
New-Item .env

# Yoki faqat faylni oching va quyidagilarni kiriting
```

`.env` fayli ichiga:

```env
TELEGRAM_TOKEN=your_bot_token_here
TELEGRAM_CHAT_ID=your_chat_id_here
PORT=3001
```

#### Telegram token olish

1. Telegramda [@BotFather](https://t.me/BotFather) ga yozing
2. `/newbot` buyrug'ini yuboring
3. Bot nomini va username'ini kiriting
4. BotFather sizga `token` beradi — uni `TELEGRAM_TOKEN`ga yozing

#### Telegram Chat ID olish

1. [@userinfobot](https://t.me/userinfobot) ga `/start` yuboring — u sizning ID'ingizni ko'rsatadi
2. Yoki guruhga bot qo'shib, guruh ID'sini olishingiz mumkin
3. Olingan ID'ni `TELEGRAM_CHAT_ID`ga yozing

### 4. Loyihani ishga tushirish

**Ikki terminal kerak bo'ladi** — biri backend, ikkinchisi frontend uchun.

**Terminal 1 — Backend server:**
```bash
npm run server
```
Muvaffaqiyatli bo'lsa:
```
Server ishga tushdi: http://localhost:3001
```

**Terminal 2 — Frontend (dev rejim):**
```bash
npm run dev
```
Muvaffaqiyatli bo'lsa:
```
  VITE v8.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

Brauzerda `http://localhost:5173` ni oching.

---

## Skriptlar

| Buyruq | Tavsif |
|--------|--------|
| `npm run dev` | Frontend dev serverni ishga tushiradi (HMR bilan) |
| `npm run server` | Backend Express serverni ishga tushiradi |
| `npm run build` | Frontendni production uchun build qiladi (`dist/` papkaga) |
| `npm run preview` | Build natijasini lokal preview qiladi |
| `npm run lint` | ESLint tekshiruvi |

---

## Loyiha strukturasi

```
date_with_me_app/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── server/
│   ├── db.js           # SQLite ulanish va jadval yaratish
│   ├── index.js        # Express server, API endpointlar
│   └── submissions.db  # SQLite baza fayli (avtomatik yaratiladi)
├── src/
│   ├── assets/
│   │   └── hero.png    # Asosiy rasm
│   ├── components/
│   │   ├── FloatingHearts.jsx   # Uchib yuruvchi yuraklar animatsiyasi
│   │   ├── ProgressHearts.jsx   # Yuqoridagi progress ko'rsatgich
│   │   ├── Step1Ask.jsx         # 1-bosqich: "Chiqasanmi?"
│   │   ├── Step2DateTime.jsx    # 2-bosqich: sana/vaqt
│   │   ├── Step3Food.jsx        # 3-bosqich: ovqat
│   │   └── StepFinal.jsx        # Yakuniy bosqich + konfetti
│   ├── App.jsx         # Asosiy state boshqaruvi
│   ├── App.css
│   ├── index.css       # Animatsiyalar va global stilllar
│   └── main.jsx        # React kirish nuqtasi
├── .env                # Maxfiy sozlamalar (git'ga qo'shilmasin!)
├── eslint.config.js
├── package.json
├── vite.config.js      # Vite + /api proxy sozlamalari
└── README.md
```

---

## API

Backend `http://localhost:3001` da ishlaydi. Vite dev serverida `/api` so'rovlari avtomatik proxy orqali backendga yo'naltiriladi.

### `POST /api/submit`

Foydalanuvchi tasdiqlagan ma'lumotlarni saqlaydi va Telegram'ga xabar yuboradi.

**Request body:**
```json
{
  "date": "2026-06-15",
  "time": "19:00",
  "foods": [
    { "emoji": "🍕", "label": "Pizza" },
    { "emoji": "🍣", "label": "Sushi" }
  ],
  "clientInfo": {
    "screen": "1920x1080",
    "language": "uz-UZ",
    "timezone": "Asia/Tashkent",
    "network": "wifi",
    "ram": "8 GB",
    "cpu": "8",
    "battery": "85%"
  }
}
```

**Response:**
```json
{ "ok": true }
```

---

## Ma'lumotlar bazasi

SQLite baza `server/submissions.db` faylida saqlanadi va server birinchi marta ishga tushganda avtomatik yaratiladi.

Bazaga qarash (ixtiyoriy):
```bash
# SQLite CLI o'rnatilgan bo'lsa
sqlite3 server/submissions.db

# Jadvallarni ko'rish
.tables

# Barcha yozuvlarni ko'rish
SELECT * FROM submissions;

# Chiqish
.quit
```

---

## Production build

```bash
# 1. Frontend build
npm run build

# 2. Backend'ni ishga tushiring
npm run server
```

`dist/` papkasidagi fayllarni istalgan static hosting xizmatiga (Netlify, Vercel, Nginx) joylashtirish mumkin. Backend esa alohida serverda (Railway, Render, VPS) ishlashi kerak.

> **Muhim:** Productionda `vite.config.js` dagi proxy ishlamaydi. Frontend'da API URL'ni to'g'ridan-to'g'ri backend manziliga o'zgartiring yoki environment variable orqali boshqaring.

---

## Xatolar va ularning yechimlari

**`better-sqlite3` o'rnatilmaydi:**
```
Node.js versiyasini tekshiring: node -v (v18+ kerak)
npm install --force
```

**Server ishga tushmaydi — port band:**
```
.env faylida PORT=3002 ga o'zgartiring
```

**Telegram xabar kelmayapti:**
- `.env` dagi tokenni tekshiring (bo'sh joy yo'qmi?)
- Chat ID to'g'riligini tekshiring
- Botni o'zingiz bilan gaplashib ko'ring: `https://api.telegram.org/bot<TOKEN>/getMe`

**`npm run dev` da "Failed to fetch" xatosi:**
- Backend server ishga tushganligini tekshiring (`npm run server`)
- Brauzer konsolida xato xabarini ko'ring

---

## .gitignore tavsiyasi

Agar git'da saqlasangiz, quyidagi fayllarni `.gitignore`ga qo'shing:

```
node_modules/
dist/
.env
server/submissions.db
```
