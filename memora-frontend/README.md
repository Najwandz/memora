# Memora — Frontend

Aplikasi visualisasi simulasi manajemen memori sistem operasi berbasis **React + Vite + TailwindCSS**.

## Fitur

| Fitur | Keterangan |
|---|---|
| **Fixed Partition** | Simulasi partisi tetap dengan visualisasi Fragmentasi Internal |
| **Dynamic Partition** | Simulasi partisi dinamis + Coalescing + Compaction |
| **4 Algoritma** | First Fit, Best Fit, Worst Fit, Next Fit |
| **PWA** | Dapat diinstall sebagai aplikasi offline |
| **Responsif** | Mobile-first, bekerja di HP maupun PC |

## Cara Menjalankan (Development)

### Prasyarat
- Node.js >= 18
- npm >= 9

### Langkah

```bash
# 1. Masuk ke folder frontend
cd memora-frontend

# 2. Install dependensi
npm install

# 3. (Opsional) Buat file .env.local untuk backend
cp .env.example .env.local
# Edit VITE_API_URL jika menggunakan backend

# 4. Jalankan server development
npm run dev
```

Buka `http://localhost:5173` di browser.

## Build Produksi

```bash
npm run build
# Output di folder dist/
npm run preview   # preview hasil build secara lokal
```

## Struktur Folder

```
src/
├── assets/          # Logo SVG
├── components/
│   ├── Book.jsx         # Komponen buku (blok memori terisi)
│   ├── Shelf.jsx        # Komponen rak buku (visualisasi RAM)
│   └── MetricsPanel.jsx # Panel statistik memori
├── pages/
│   ├── Home.jsx         # Halaman utama / pilihan mode
│   ├── FixedSim.jsx     # Simulasi Fixed Partition
│   └── DynamicSim.jsx   # Simulasi Dynamic Partition
├── services/
│   └── api.js           # HTTP client ke backend FastAPI
├── store/
│   └── memoryStore.js   # Logika state & reducer memori
├── utils/
│   └── memoryEngine.js  # Engine alokasi/dealokasi murni (pure functions)
├── App.jsx
├── main.jsx
└── index.css
```

## Variabel Lingkungan

| Variabel | Default | Keterangan |
|---|---|---|
| `VITE_API_URL` | `http://localhost:8000` | URL backend FastAPI |

Buat file `.env.local` (tidak di-commit) berdasarkan `.env.example`.

## Deploy ke Vercel / Netlify

```bash
npm run build
# Upload folder dist/ ke Vercel / Netlify
# Tambahkan environment variable VITE_API_URL jika menggunakan backend
```
