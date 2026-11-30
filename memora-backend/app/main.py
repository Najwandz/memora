from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.endpoints import router as api_router

app = FastAPI(
    title="Memora API",
    version="1.0.0",
    description="REST API untuk simulasi manajemen memori sistem operasi (Fixed & Dynamic Partition).",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS — izinkan semua origin saat development.
# Untuk produksi ganti allow_origins dengan URL frontend yang spesifik.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["Content-Type", "Accept"],
)

app.include_router(api_router, prefix="/api", tags=["Simulasi Memori"])


@app.get("/", tags=["Health"])
def root():
    return {
        "status": "ok",
        "message": "Memora Backend API berjalan.",
        "docs": "/docs",
        "version": "1.0.0",
    }


@app.get("/health", tags=["Health"])
def health():
    return {"status": "healthy"}
