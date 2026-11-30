// api.js — Service layer untuk komunikasi ke backend Memora.
// Gunakan variabel lingkungan VITE_API_URL untuk mengatur URL backend.
// Contoh di .env.local: VITE_API_URL=http://localhost:8000
//
// Catatan: Semua simulasi (alokasi, koalescing, kompaksi) SUDAH berjalan
// full di frontend (memoryEngine.js) tanpa perlu backend.
// File ini disiapkan jika kelak ada fitur online (riwayat simulasi, dsb).

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

async function request(method, path, body = null) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${API_BASE_URL}${path}`, opts);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`API ${method} ${path} → ${res.status}: ${text}`);
  }
  return res.json();
}

// ── Alokasi memori via backend ──────────────────────────────────────────────
export async function apiAllocate({ blocks, process_id, process_size, algorithm, mode, last_index }) {
  return request('POST', '/api/allocate', { blocks, process_id, process_size, algorithm, mode, last_index });
}

// ── Dealokasi via backend ───────────────────────────────────────────────────
export async function apiDeallocate({ blocks, process_id, mode, auto_coalesce }) {
  return request('POST', '/api/deallocate', { blocks, process_id, mode, auto_coalesce });
}

// ── Koalescing via backend ──────────────────────────────────────────────────
export async function apiCoalesce({ blocks }) {
  return request('POST', '/api/coalesce', { blocks });
}

// ── Kompaksi via backend ────────────────────────────────────────────────────
export async function apiCompact({ blocks }) {
  return request('POST', '/api/compact', { blocks });
}
