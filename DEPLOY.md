# 🚀 Panduan Deploy Memora — Siap Tayang Online

> Panduan ini membawa Memora dari laptop ke internet gratis dalam ~10 menit.

---

## Pilihan Platform (Semua GRATIS)

| Bagian | Platform | URL |
|---|---|---|
| **Frontend** | Netlify ⭐ (termudah) atau Vercel | https://app.netlify.com |
| **Backend** | Vercel ⭐ atau Render | https://vercel.com |

> **Catatan:** Karena semua logika simulasi sudah di frontend (pure JavaScript),
> backend bersifat **opsional**. Frontend bisa tayang sendiri tanpa backend.

---

## LANGKAH 0 — Pastikan Kode di GitHub

```bash
# Dari root folder memora/
git add .
git commit -m "feat: siap deploy"
git push origin main
```

---

## BAGIAN A — Deploy Frontend ke Netlify (Termudah)

### 1. Buka https://app.netlify.com → Login dengan GitHub

### 2. Klik **"Add new site" → "Import an existing project"**

### 3. Pilih repository GitHub kamu

### 4. Isi pengaturan build:

| Field | Nilai |
|---|---|
| **Base directory** | `memora-frontend` |
| **Build command** | `npm run build` |
| **Publish directory** | `memora-frontend/dist` |

### 5. Klik **"Deploy site"** — selesai! ✅

Netlify akan otomatis membaca `netlify.toml` untuk konfigurasi redirect SPA.

### 6. (Opsional) Ganti domain
Netlify → Site settings → Domain management → Add custom domain.

---

## BAGIAN B — Deploy Frontend ke Vercel (Alternatif)

### 1. Install Vercel CLI
```bash
npm install -g vercel
```

### 2. Deploy dari folder frontend
```bash
cd memora-frontend
vercel --prod
```

### 3. Jawab pertanyaan CLI:
- **Set up and deploy?** → `Y`
- **Which scope?** → pilih akun kamu
- **Link to existing project?** → `N`
- **What's your project's name?** → `memora`
- **In which directory is your code located?** → `./` (sudah di dalam folder)
- **Override settings?** → `N`

---

## BAGIAN C — Deploy Backend ke Vercel (Opsional)

### 1. Deploy dari folder backend
```bash
cd memora-backend
vercel --prod
```

### 2. Catat URL yang didapat (contoh: `https://memora-backend.vercel.app`)

### 3. Set environment variable di Netlify/Vercel frontend:
```
VITE_API_URL = https://memora-backend.vercel.app
```

> **Catatan Vercel Python:** Vercel menyediakan Serverless Python gratis.
> Pastikan `vercel.json` di `memora-backend/` sudah ada (sudah ada ✅).

---

## BAGIAN D — Deploy Backend ke Render (Alternatif, lebih stabil)

### 1. Buka https://render.com → Login dengan GitHub

### 2. Klik **"New" → "Web Service"**

### 3. Pilih repository dan isi:

| Field | Nilai |
|---|---|
| **Root Directory** | `memora-backend` |
| **Runtime** | `Python 3` |
| **Build Command** | `pip install -r requirements.txt` |
| **Start Command** | `uvicorn app.main:app --host 0.0.0.0 --port $PORT` |
| **Instance Type** | `Free` |

### 4. Klik **"Create Web Service"** ✅

---

## BAGIAN E — Hubungkan Frontend & Backend (Opsional)

Setelah backend tayang, tambahkan environment variable di Netlify:

1. Netlify → Site settings → **Environment variables**
2. Tambahkan:
   ```
   VITE_API_URL = https://URL-BACKEND-KAMU.vercel.app
   ```
3. Trigger redeploy: Deploys → **Trigger deploy**

---

## Checklist Sebelum Deploy

- [x] `npm run build` berhasil (dist/ berisi file)
- [x] `vercel.json` ada di `memora-frontend/` dan `memora-backend/`
- [x] `netlify.toml` ada di `memora-frontend/`
- [x] `requirements.txt` berisi versi yang tepat
- [x] `Procfile` ada di `memora-backend/`
- [x] `.gitignore` sudah mengecualikan `node_modules/`, `dist/`, `.venv/`
- [x] Kode sudah di-push ke GitHub

---

## Troubleshooting

### "Page Not Found" setelah deploy frontend
→ SPA redirect belum aktif. Pastikan `netlify.toml` atau `vercel.json` sudah ada dan ter-commit.

### CORS error saat frontend memanggil backend
→ Backend sudah mengizinkan `*` di CORS. Pastikan URL `VITE_API_URL` benar.

### Build gagal di Netlify: "terser not found"
→ `terser` sudah ditambahkan ke `devDependencies`. Pastikan sudah `git add package.json`.

### Backend Vercel: "Function timeout"
→ Vercel Serverless Python gratis punya limit 10 detik. Semua endpoint Memora jauh di bawah limit.
