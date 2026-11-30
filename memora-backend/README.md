# Memora — Backend

REST API untuk simulasi manajemen memori sistem operasi, dibangun dengan **FastAPI** (Python).

## Endpoint API

| Method | Path | Keterangan |
|---|---|---|
| `GET` | `/` | Health check |
| `POST` | `/api/allocate` | Alokasi memori (First/Best/Worst/Next Fit) |
| `POST` | `/api/deallocate` | Dealokasi proses dari memori |
| `POST` | `/api/coalesce` | Gabungkan hole kosong bersebelahan |
| `POST` | `/api/compact` | Kompaksi — geser semua proses ke kiri |

## Cara Menjalankan (Development)

### Prasyarat
- Python >= 3.11
- pip

### Langkah

```bash
# 1. Masuk ke folder backend
cd memora-backend

# 2. (Disarankan) Buat virtual environment
python -m venv .venv
.venv\Scripts\activate      # Windows
# source .venv/bin/activate  # Linux/macOS

# 3. Install dependensi
pip install -r requirements.txt

# 4. Jalankan server
uvicorn app.main:app --reload --port 8000
```

API tersedia di `http://localhost:8000`.  
Dokumentasi interaktif: `http://localhost:8000/docs`

## Struktur Folder

```
app/
├── api/
│   └── endpoints.py     # Router FastAPI (allocate, deallocate, coalesce, compact)
├── core/
│   ├── allocation.py    # Logika First/Best/Worst/Next Fit
│   └── optimization.py  # Coalescing, Compaction, Deallocasi
├── database/
│   └── schema.sql       # Skema tabel (users, simulation_history)
├── __init__.py
└── main.py              # Entry point FastAPI + CORS
requirements.txt
vercel.json              # Konfigurasi deploy ke Vercel
```

## Deploy ke Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login dan deploy dari folder memora-backend/
cd memora-backend
vercel --prod
```

`vercel.json` sudah dikonfigurasi untuk `@vercel/python`.

## Contoh Request

### Alokasi (First Fit, Dynamic)
```json
POST /api/allocate
{
  "blocks": [{"size": 1000, "is_free": true, "process_size": 0, "internal_frag": 0}],
  "process_id": "P1",
  "process_size": 300,
  "algorithm": "first_fit",
  "mode": "dynamic",
  "last_index": 0
}
```

### Response
```json
{
  "success": true,
  "message": "Buku P1 berhasil dialokasikan menggunakan first_fit.",
  "external_fragmentation": false,
  "last_index": 0,
  "blocks": [
    {"id": "P1", "size": 300, "is_free": false, "process_size": 300, "internal_frag": 0},
    {"id": null, "size": 700, "is_free": true, "process_size": 0, "internal_frag": 0}
  ]
}
```
