# 📚 Memora — Simulasi Alokasi Memori

> **Mata Kuliah:** Sistem Operasi — Semester 3  
> **Topik:** Manajemen Memori: Fixed & Dynamic Partition  
> **Status:** ✅ Siap Tayang Online

Aplikasi web interaktif yang memvisualisasikan manajemen memori sistem operasi sebagai **rak buku**. Mendukung algoritma **First Fit, Best Fit, Worst Fit,** dan **Next Fit** pada dua mode partisi.

---

## 🌐 Deploy Cepat (5 Menit)

Lihat **[DEPLOY.md](./DEPLOY.md)** untuk panduan lengkap.

### Frontend ke Netlify (Termudah)
1. Push ke GitHub
2. Buka [app.netlify.com](https://app.netlify.com) → Import repo
3. Base dir: `memora-frontend` | Build: `npm run build` | Publish: `memora-frontend/dist`
4. ✅ Selesai — Netlify membaca `netlify.toml` otomatis

### Frontend ke Vercel
```bash
cd memora-frontend
npx vercel --prod
```

### Backend ke Vercel (Opsional)
```bash
cd memora-backend
npx vercel --prod
```

---

## 🗂️ Struktur Monorepo

```
memora/
├── memora-frontend/      # React + Vite + TailwindCSS (PWA)
│   ├── src/
│   │   ├── pages/        # Home, FixedSim, DynamicSim
│   │   ├── components/   # Book, Shelf, MetricsPanel
│   │   ├── utils/        # memoryEngine.js (pure JS, tanpa server)
│   │   └── store/        # memoryStore.js (reducer)
│   ├── public/           # Icon PWA
│   ├── dist/             # ✅ Build produksi (siap upload)
│   ├── netlify.toml      # ✅ Config Netlify
│   └── vercel.json       # ✅ Config Vercel
├── memora-backend/       # FastAPI (Python)
│   ├── app/
│   │   ├── api/          # endpoints.py
│   │   └── core/         # allocation.py, optimization.py
│   ├── vercel.json       # ✅ Config Vercel Serverless
│   ├── Procfile          # ✅ Config Render/Railway
│   └── requirements.txt  # ✅ Versi dipinned
├── DEPLOY.md             # ✅ Panduan deploy lengkap
└── README.md
```

---

## ✨ Fitur Utama

| Fitur | Keterangan |
|---|---|
| **Mode Fixed Partition** | Sekat permanen — visualisasi Fragmentasi Internal (pola diagonal) |
| **Mode Dynamic Partition** | Sekat fleksibel — Coalescing & Compaction |
| **4 Algoritma Alokasi** | First Fit · Best Fit · Worst Fit · Next Fit |
| **Next Fit Pointer** | Penanda blok terakhir diproses (▼) |
| **Auto-Coalesce** | Gabung hole otomatis setiap dealokasi |
| **PWA** | Dapat diinstall & berjalan **offline** |
| **Responsif** | Mobile-first — HP, tablet, PC |

---

## 🚀 Development Lokal

### Frontend
```bash
cd memora-frontend
npm install
npm run dev
# → http://localhost:5173
```

### Backend (Opsional)
```bash
cd memora-backend
python -m venv .venv
.venv\Scripts\activate      # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
# → http://localhost:8000/docs
```

> **Catatan Penting:** Semua simulasi berjalan **100% di frontend** (pure JavaScript — `memoryEngine.js`).  
> Backend hanya diperlukan untuk fitur tambahan. Frontend bisa tayang mandiri.

---

## 🏗️ Arsitektur

```
Browser (React SPA + PWA)
    │
    ├── memoryEngine.js  ← Semua logika simulasi (offline-first)
    │
    └── api.js  ← Opsional: HTTP ke FastAPI backend
                       │
                   FastAPI (Vercel/Render)
                       └── allocation.py + optimization.py
```

---

## 📦 Teknologi

| Layer | Stack |
|---|---|
| Frontend UI | React 18, TailwindCSS 3 |
| Build | Vite 5 + Terser |
| PWA | vite-plugin-pwa + Workbox |
| Mobile | Capacitor (Android APK) |
| Backend | FastAPI, Pydantic v2, Uvicorn |
| Deploy | Netlify / Vercel (frontend) · Vercel / Render (backend) |
