# สำนักศาสนศึกษาวัดมัชฌิมาวาส — Project Structure

## โครงสร้างไฟล์

```
wat-matchima/
│
├── index.html              ← ไฟล์หลัก (แก้เนื้อหาหน้าเว็บที่นี่)
│
├── css/
│   └── styles.css          ← CSS ทั้งหมด (สี, component, layout)
│
├── js/
│   ├── main.js             ← Entry point — รวม init ทุก module
│   ├── api.js              ← 🔑 ตั้งค่า API Key และ Model ที่นี่
│   ├── chat.js             ← AI Chat Widget logic
│   └── summary.js          ← AI Document Summary logic
│
├── components/             ← HTML partials (reference เท่านั้น)
│   ├── nav.html            ← Navigation bar
│   └── chat-widget.html    ← Chat widget HTML
│
└── assets/
    └── images/
        └── logo2.png       ← ใส่รูปภาพทั้งหมดที่นี่
```

---

## 🚀 วิธีเริ่มต้นใช้งาน

### 1. ตั้งค่า API Key
เปิด `js/api.js` แล้วแก้บรรทัดนี้:
```js
const API_KEY = "sk-ant-xxxxx...";  // ← ใส่ Anthropic API Key
```

### 2. รันเว็บ
เปิดด้วย Live Server (VS Code) หรือ:
```bash
npx serve .
```
> ⚠️ ต้องรันผ่าน HTTP Server (ไม่ใช่ file://) เพราะใช้ ES Modules

---

## ✏️ คู่มือแก้ไขสิ่งต่างๆ

| ต้องการแก้อะไร | แก้ที่ไฟล์ไหน |
|---|---|
| สี / ฟอนต์ / theme | `css/styles.css` → `:root { }` |
| เมนู navigation | `index.html` → `<nav>` section |
| เนื้อหา sections | `index.html` → แต่ละ `<section>` |
| เพิ่มเอกสาร PDF ใหม่ | `index.html` → `#resources` section (copy block แล้วแก้ `data-summary-topic`) |
| คำพูด AI ธรรมะ | `js/chat.js` → `SYSTEM_PROMPT` |
| คำพูด AI สรุปเอกสาร | `js/summary.js` → `SYSTEM_PROMPT` |
| เปลี่ยน AI Model | `js/api.js` → `const MODEL` |
| สถิติตัวเลข | `index.html` → `#home` section → stats grid |
| ข้อมูลบัญชีบริจาค | `index.html` → `#contact` section |
| โลโก้ | แทนที่ `assets/images/logo2.png` |

---

## ⚡ ประสิทธิภาพที่ปรับปรุง

- **ES Modules** (`type="module"`) → โค้ด JS โหลดแบบ async ไม่บล็อก HTML
- **`defer` โดยอัตโนมัติ** → module scripts รันหลัง DOM parse เสร็จ
- **`rel="preconnect"`** → เชื่อมต่อ Google Fonts ล่วงหน้า ลด latency
- **Exponential Backoff** → retry อัตโนมัติเมื่อ API error
- **Separation of Concerns** → แต่ละไฟล์มีหน้าที่เดียว แก้ง่าย ไม่กระทบกัน
